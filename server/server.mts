import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'bun';
import { Hono } from 'hono';
import { bodyLimit } from 'hono/body-limit';
import { cors } from 'hono/cors';
import { stream } from 'hono/streaming';
import { z } from 'zod';
import { access, principal, protectedMode } from './access.mts';
import { type Plan, planTurn } from './agent.mts';
import { answer } from './answer.mts';
import { createCalls, type Session, type VoiceEvent } from './calls.mts';
import {
  mergeHistory,
  messageText,
  newTopic,
  questionBody,
  resumeTopic,
  social,
  spokenQuestion,
  voiceBody,
} from './context.mts';
import { type Decide, decide } from './decision.mts';
import { sourcesFor } from './evidence.mts';
import { evidenceId, execute } from './execution.mts';
import { clarify, hasQuestion, repetitionGuard, stopped } from './guard.mts';
import { suggestions } from './guidance.mts';
import { createRelay } from './relay.mts';
import { retrieve, type Source, type Turn } from './retrieval.mts';
import { temporaryOrigin } from './temporary.mts';

const question = z.string().trim().min(1).max(500);
const textBody = z.object({
  session: z.string().uuid(),
  question,
  locale: z.literal('en').default('en'),
  page: z
    .string()
    .regex(/^\/(?!zh-CN(?:\/|$))[\w./%-]*$/i)
    .max(500),
});

export function createApp(
  options: {
    retrieve: typeof retrieve;
    answer: typeof answer;
    voiceKey?: string;
    decide?: Decide;
  } = {
    retrieve,
    answer,
    voiceKey: process.env.DOCVOICE_VOICE_KEY,
    decide: decide,
  },
  makeAgent?: Parameters<typeof createCalls>[2],
  context?: {
    sessions: Map<string, Session>;
    voice?: {
      key: string;
      session: string;
      epoch: string;
      events: VoiceEvent[];
      controller: AbortController;
    };
  },
) {
  const sessions = context?.sessions ?? new Map<string, Session>();
  const app = new Hono();
  const origin = process.env.DOCVOICE_UI_ORIGIN || 'http://127.0.0.1:3210';
  app.use('*', access(origin));
  app.use('*', bodyLimit({ maxSize: 64 * 1024 }));
  const localRelay = createRelay((path, init) => app.request(path, init));
  const calls = createCalls(
    sessions,
    origin,
    makeAgent,
    process.env,
    (hosts, signal, onLost) =>
      temporaryOrigin(hosts, signal, onLost, localRelay.fetch),
  );
  app.route('/voice', calls.app);
  app.get(
    '/rtc.js',
    async () =>
      new Response(
        await readFile(new URL(import.meta.resolve('agora-rtc-sdk-ng'))),
        { headers: { 'Content-Type': 'application/javascript' } },
      ),
  );
  let captions: Promise<string> | undefined;
  app.get('/captions.js', async () => {
    captions ??= build({
      entrypoints: [fileURLToPath(new URL('./captions.mts', import.meta.url))],
      target: 'browser',
      format: 'iife',
      minify: true,
      define: { 'process.env.NODE_ENV': '"production"' },
    }).then((result) => {
      if (!result.success) throw new Error('Caption bundle unavailable');
      return result.outputs[0].text();
    });
    try {
      return new Response(await captions, {
        headers: { 'Content-Type': 'application/javascript' },
      });
    } catch {
      captions = undefined;
      return new Response(null, { status: 503 });
    }
  });
  app.use(
    '/chat',
    cors({ origin, allowMethods: ['POST'], allowHeaders: ['Content-Type'] }),
  );
  app.on('POST', ['/chat', '/api/convoai/chat/completions'], async (c) => {
    const call =
      c.req.path === '/chat'
        ? undefined
        : context?.voice &&
            c.req.header('Authorization') === 'Bearer ' + context.voice.key
          ? context.voice
          : calls.authenticate(c.req.header('Authorization'));
    if (c.req.header('X-Docvoice-Relay') && !call)
      return c.json({ error: 'unauthorized' }, 401);
    const voice = c.req.path !== '/chat';
    if (
      voice &&
      !call &&
      (protectedMode() ||
        !options.voiceKey ||
        c.req.header('Authorization') !== `Bearer ${options.voiceKey}`)
    )
      return c.json({ error: 'unauthorized' }, 401);
    if (c.req.header('Origin') && c.req.header('Origin') !== origin)
      return c.json({ error: 'invalid origin' }, 403);
    if (!c.req.header('Content-Type')?.startsWith('application/json'))
      return c.json({ error: 'requires JSON' }, 415);
    const body = await c.req.json().catch(() => null);
    const messages = voice
      ? voiceBody.safeParse(body).data?.messages
      : undefined;
    const last = messages?.at(-1);
    const input = textBody.safeParse(
      voice
        ? {
            session: call?.session ?? c.req.header('X-Docs-Voice-Session'),
            question: last?.role === 'user' ? messageText(last) : null,
            page: '/',
          }
        : body,
    );
    if (!input.success) return c.json({ error: 'invalid request' }, 400);
    const { session: id, question: prompt, page } = input.data;
    for (const [key, value] of sessions)
      if (value.expires < Date.now() && !value.busy) sessions.delete(key);
    const existing = sessions.get(id);
    const owner = principal(c.req.header('X-Docvoice-User'));
    if (!voice && existing && existing.owner !== owner)
      return c.json({ error: 'unknown session' }, 404);
    if (voice && !existing) return c.json({ error: 'session expired' }, 404);
    const locale = voice ? (existing?.locale ?? 'en') : input.data.locale;

    if (existing?.locale && existing.locale !== locale)
      return c.json({ error: 'language mismatch' }, 409);
    const bodyText = questionBody(prompt);
    const acknowledgement = !bodyText && hasQuestion(prompt);
    const valid = hasQuestion(prompt) && hasQuestion(bodyText);
    if (valid && !existing && sessions.size >= 100)
      return c.json({ error: 'busy' }, 429);
    const state: Session = existing ?? {
      page,
      owner,
      turns: [] as Turn[],
      expires: 0,
      busy: false,
    };
    const epoch = call?.epoch;
    if (
      call &&
      last?.turn_id != null &&
      call.events.some(
        (e) =>
          e.epoch === epoch &&
          e.turnId === last.turn_id &&
          (e.original ?? e.question) === prompt &&
          (e.phase === 'pending' || e.phase === 'complete'),
      )
    )
      return c.json({ error: 'duplicate turn' }, 409);
    if (call && valid) state.cancel?.abort();
    if (state.busy && !(call && valid && state.cancel))
      return c.json({ error: 'turn in progress' }, 409);
    state.locale = locale;
    if (valid && !voice) state.page = page;
    state.busy = true;
    if (valid) {
      state.expires = Date.now() + 15 * 60 * 1000;
      sessions.set(id, state);
    }
    const generation = new AbortController();
    if (call) state.cancel = generation;
    function release() {
      if (call && state.cancel !== generation) return;
      state.cancel = undefined;
      state.busy = false;
    }
    const signal = AbortSignal.any([
      ...(call ? [call.controller.signal] : []),
      c.req.raw.signal,
      generation.signal,
      AbortSignal.timeout(60000),
    ]);
    const next = valid ? newTopic(bodyText) : undefined;
    const reset = next !== undefined;
    const resume =
      valid && !reset
        ? resumeTopic(
            voice ? spokenQuestion(prompt, state.turns) : bodyText,
            state.turns,
            state.archive,
          )
        : undefined;
    const restore = resume?.fromArchive;
    const active = reset ? [] : restore ? (state.archive ?? []) : state.turns;
    const history =
      valid && messages
        ? mergeHistory(
            active,
            messages,
            epoch,
            reset || !!restore || state.scopedHistory,
          )
        : active;
    const understood =
      voice && valid ? spokenQuestion(prompt, history) : prompt;
    const inputText = voice ? understood : bodyText;
    const subject =
      next === undefined
        ? inputText
        : voice
          ? spokenQuestion(next, history)
          : next;
    const intent = subject;
    const localReply =
      valid &&
      (next !== undefined && !hasQuestion(intent)
        ? 'What would you like to ask?'
        : social(intent));
    const event: VoiceEvent | undefined = call
      ? {
          id: `chatcmpl-${crypto.randomUUID()}`,
          epoch,
          turnId: last?.turn_id,
          question: understood,
          original: understood !== prompt ? prompt : undefined,
          answer: '',
          phase: 'pending',
        }
      : undefined;
    if (call && event) {
      for (const m of messages ?? []) {
        if (
          m.role !== 'assistant' ||
          !m.metadata?.interrupted ||
          m.turn_id == null
        )
          continue;
        const old = call.events.find(
          (e) => e.epoch === epoch && e.turnId === m.turn_id,
        );
        if (old) {
          old.phase = 'interrupted';
          old.answer = messageText(m);
        }
      }
      call.events.push(event);
      if (call.events.length > 30) call.events.shift();
      signal.addEventListener(
        'abort',
        () => {
          if (event.phase === 'pending') event.phase = 'interrupted';
        },
        { once: true },
      );
    }

    let clarification = '';
    let source: Awaited<ReturnType<typeof retrieve>>;
    let plan: Plan = { query: '', link: false };
    const started = performance.now();
    let planned = started,
      readAt = started,
      attempts = 0,
      first = 0;
    try {
      if (valid && !localReply) {
        const prior = resume?.turn;
        plan = resume?.missing
          ? {
              query: '',
              link: false,
              message: 'Which topic would you like to return to?',
            }
          : prior?.source
            ? {
                query: prior.query,
                source: prior.source,
                link: false,
                resumed: true,
                related: prior.related,
                locale,
              }
            : await planTurn(
                subject,
                history,
                signal,
                options.decide,
                state.page,
                locale,
                voice,
              );
      }
      planned = performance.now();
      signal.throwIfAborted();
      const result = await execute(
        plan,
        subject,
        history,
        signal,
        options.retrieve,
        options.decide,
      );
      source = result.source;
      attempts = result.attempts;
      readAt = performance.now();
      signal.throwIfAborted();
      if (plan.message) clarification = plan.message;
      if (valid && !localReply && !source && !clarification) {
        const previous = [...history].reverse().find((t) => t.source)?.source;
        clarification = previous
          ? history.at(-1)?.unresolved
            ? 'You can say “go back” to resume our last topic, or describe what you want to do.'
            : 'I couldn’t match that to the docs. Would you like to go back to ' +
              previous.title +
              ' or try something else?'
          : 'I could not verify this in the English docs. Which product or platform do you mean?';
      }
      const lastAttempt = history.at(-1);
      if (
        clarification &&
        lastAttempt?.unresolved &&
        lastAttempt.answer === clarification
      ) {
        const previous = [...history].reverse().find((t) => t.source)?.source;
        clarification = previous
          ? `Say “go back” to return to ${previous.title}, or tell me what you want to do.`
          : 'What are you trying to build or fix?';
      }
    } catch {
      if (process.env.DOCVOICE_METRICS === '1')
        console.log(
          JSON.stringify({
            status: signal.aborted ? 'cancelled' : 'unavailable',
            locale,
            totalMs: Math.round(performance.now() - started),
          }),
        );
      if (event && event.phase === 'pending') event.phase = 'failed';
      release();
      return c.json(
        {
          error:
            planned === started
              ? 'Check your model endpoint, key and chat model configuration.'
              : 'English document search is unavailable. Please retry.',
        },
        502,
      );
    }
    const { query } = plan;
    const resolvedQuestion =
      plan.action === 'rephrase'
        ? 'Explain the previous answer in simpler words.'
        : intent;
    const sources = source
      ? [source, ...(plan.related ?? [])].map((item: Source) => ({
          id: evidenceId(item),
          preview: item.excerpt
            .split('\n')
            .map((line) => line.trim())
            .filter(
              (line) => line.length > 18 && !/^[#<{>|]|https?:|[{}]/.test(line),
            )
            .slice(0, 2)
            .join(' ')
            .slice(0, 320),
          title: item.title,
          url: item.url,
        }))
      : [];
    const followups =
      source && !plan.link && !clarification
        ? suggestions(source, plan, history, intent)
        : [];
    if (event && source) {
      event.locate = plan.locate;
      event.suggestions = followups;
      event.source = sources[0];
      event.sources = sources;
    }
    c.header('Cache-Control', 'no-store');
    c.header(
      'Content-Type',
      voice
        ? 'text/event-stream; charset=utf-8'
        : 'application/x-ndjson; charset=utf-8',
    );
    const completion = {
      id: event?.id ?? `chatcmpl-${crypto.randomUUID()}`,
      created: Math.floor(Date.now() / 1000),
      object: 'chat.completion.chunk',
      model: 'docvoice',
    };
    return stream(c, async (out) => {
      const send = (data: unknown) =>
        out.write(
          (voice ? 'data: ' : '') +
            JSON.stringify(data) +
            (voice ? '\n\n' : '\n'),
        );
      const chunk = (delta: object, finish_reason: string | null = null) =>
        send({ ...completion, choices: [{ index: 0, delta, finish_reason }] });
      try {
        if (voice) await chunk({ role: 'assistant' });
        else if (source)
          await send({ source: sources[0], sources, locate: plan.locate });
        let text = '';
        const repeats = repetitionGuard();
        let looping = false;
        const response = localReply
          ? [localReply]
          : acknowledgement
            ? ['Happy to help.']
            : clarification
              ? [clarification]
              : !valid
                ? [clarify]
                : plan.link
                  ? [
                      source
                        ? `See ${source.title}.`
                        : 'Which topic do you need a link for?',
                    ]
                  : options.answer(
                      'resumed' in plan && plan.resumed
                        ? 'Briefly recap the previous topic.'
                        : resolvedQuestion,
                      history.filter(
                        (t) => source && t.source?.url === source.url,
                      ),
                      source,
                      voice,
                      signal,
                      plan,
                    );
        for await (const delta of response) {
          if (signal.aborted || out.aborted) return;
          if (repeats(delta)) {
            looping = true;
            if (event) {
              event.phase = 'failed';
              event.answer = stopped;
            }
            generation.abort();
            break;
          }
          if (!first) first = performance.now();
          text += delta;
          if (event) event.answer = text;
          if (voice) await chunk({ content: delta });
          else
            await send({
              delta,
              evidenceIds: source
                ? sourcesFor(delta, [source, ...(plan.related ?? [])]).map(
                    evidenceId,
                  )
                : [],
            });
        }
        if (looping) {
          if (voice) await chunk({ content: stopped });
          else await send({ error: stopped });
        } else if (!text.trim() || signal.aborted || out.aborted)
          throw new Error('incomplete');
        if (voice) {
          await chunk({}, 'stop');
          await out.write('data: [DONE]\n\n');
        } else await send({ done: true, suggestions: followups });
        if (event && event.phase === 'pending') event.phase = 'complete';
        if (signal.aborted || out.aborted) return;
        if (reset || restore) {
          if (state.turns.some((t) => t.source)) state.archive = state.turns;
          state.turns = active;
          state.scopedHistory = true;
        }
        if (
          !valid ||
          localReply ||
          looping ||
          signal.aborted ||
          (clarification && !query && !plan.exclude && plan.action !== 'ask')
        )
          return;
        // Repeated failed attempts must not evict the last useful topic.
        const saved =
          !source && history.at(-1)?.unresolved
            ? history.slice(0, -1)
            : history;
        state.turns = [
          ...saved.slice(-14),
          {
            question: prompt,
            alternatives:
              plan.alternatives ??
              (plan.source ? history.at(-1)?.alternatives : undefined),
            related: plan.related,
            callId: epoch,
            unresolved: !source,
            confirmation: plan.confirmation,
            query,
            source,
            answer: text,
            turnId: last?.turn_id,
          },
        ];
      } catch {
        if (event && event.phase === 'pending') event.phase = 'failed';
        if (!out.aborted && !signal.aborted) {
          const message = 'Answer interrupted. Please retry.';
          if (voice) {
            await chunk({ content: message });
            await chunk({}, 'stop');
            await out.write('data: [DONE]\n\n');
          } else await send({ error: message });
        }
      } finally {
        if (process.env.DOCVOICE_METRICS === '1')
          console.log(
            JSON.stringify({
              channel: voice ? 'voice' : 'text',
              locale,
              action: plan.action,
              attempts,
              decisionMs: Math.round(planned - started),
              retrievalMs: Math.round(readAt - planned),
              firstTextMs: first ? Math.round(first - started) : null,
              totalMs: Math.round(performance.now() - started),
              status: signal.aborted
                ? 'cancelled'
                : source
                  ? 'matched'
                  : localReply
                    ? 'social'
                    : 'no_match',
              sources: sources.map((s) => s.id),
            }),
          );
        if (event && event.phase === 'pending') event.phase = 'interrupted';
        release();
      }
    });
  });
  return app;
}

export default {
  hostname: '127.0.0.1',
  port: Number(process.env.DOCVOICE_PORT || 8892),
  idleTimeout: 70,
  fetch: createApp().fetch,
};
