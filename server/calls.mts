import {
  Agent,
  AgoraClient,
  Area,
  CustomLLM,
  DeepgramSTT,
  MiniMaxTTS,
} from 'agora-agents';
import { ConvoAITokenBuilder, RtcRole, RtcTokenBuilder } from 'agora-token';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { z } from 'zod';
import { principal, protectedMode } from './access.mts';
import type { Turn } from './retrieval.mts';
import { temporaryOrigin } from './temporary.mts';

export type Session = {
  owner?: string;
  turns: Turn[];
  locale?: 'en';
  archive?: Turn[];
  // After a reset the engine can still replay messages from the old topic.
  scopedHistory?: boolean;
  page: string;
  expires: number;
  busy: boolean;
  cancel?: AbortController;
};
const lifetime = 600;
export const callInput = z.object({
  session: z.string().uuid(),
  locale: z.literal('en').default('en'),
  recognition: z.literal('nova-3').default('nova-3'),
  page: z
    .string()
    .regex(/^\/(?!zh-CN(?:\/|$))[\w./%-]*$/i)
    .max(500),
});
const address = z.object({ id: z.string().uuid() });
export const callbackPath = '/api/convoai/chat/completions';
export function issueTicket(appId: string, cert: string) {
  const id = crypto.randomUUID(),
    channel = `docs${id.replaceAll('-', '')}`,
    key = crypto.randomUUID();
  // RTM user IDs are scoped to the app, not the individual RTC channel.
  const uid =
    10000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 1000000000);
  const agentUid = uid + 1000000000;
  const token = RtcTokenBuilder.buildTokenWithRtm(
    appId,
    cert,
    channel,
    String(uid),
    RtcRole.PUBLISHER,
    lifetime,
    lifetime,
  );

  return { id, channel, key, uid, agentUid, token, lifetime, appId };
}
export function createAgent(
  channel: string,
  key: string,
  url: string,
  appId: string,
  appCertificate: string,
  uid: number,
  agentUid: number,
) {
  const token = ConvoAITokenBuilder.buildToken(
    appId,
    appCertificate,
    channel,
    String(agentUid),
    lifetime + 60,
    lifetime + 60,
  );
  const client = new AgoraClient({
    area: Area.US,
    appId,
    appCertificate,
    authToken: token,
  });
  return new Agent({
    client,
    instructions: 'Answer briefly in English using Agora docs.',
    advancedFeatures: { enable_rtm: true, enable_tools: false },
    turnDetection: {
      language: 'en-US',
      config: {
        speech_threshold: 0.5,
        start_of_speech: {
          mode: 'vad',
          vad_config: {
            interrupt_duration_ms: 160,
            prefix_padding_ms: 300,
          },
        },
        end_of_speech: {
          mode: 'vad',
          vad_config: {
            silence_duration_ms: 480,
          },
        },
      },
    },
    parameters: {
      audio_scenario: 'chorus',
      data_channel: 'rtm',
      enable_error_message: true,
      enable_metrics: true,
    },
    fillerWords: {
      enable: true,
      trigger: { fixed_time_config: { response_wait_ms: 2400 } },
      content: {
        mode: 'static',
        static_config: {
          phrases: ['Let me check.'],
          selection_rule: 'shuffle',
        },
      },
    },
    greeting: 'Hi, how can I help?',
    failureMessage: 'Please try again.',
  })
    .withStt(
      new DeepgramSTT({
        model: 'nova-3',
        language: 'en',
        punctuation: false,
        keyterm: 'video%20calls',
      }),
    )
    .withLlm(
      new CustomLLM({ url, apiKey: key, model: 'docvoice', maxHistory: 15 }),
    )
    .withTts(
      new MiniMaxTTS({
        model: 'speech_2_6_turbo',
        voiceId: 'English_captivating_female1',
      }),
    )
    .createSession({
      channel,
      token,
      agentUid: String(agentUid),
      remoteUids: [String(uid)],
      idleTimeout: 30,
      expiresIn: lifetime + 60,
      debug: false,
    });
}
type AgentHandle = Pick<ReturnType<typeof createAgent>, 'start' | 'stop'>;
export type VoiceEvent = {
  locate?: boolean;
  suggestions?: string[];
  epoch?: string;
  original?: string;
  id: string;
  question: string;
  answer: string;
  turnId?: string | number;
  sources?: { title: string; url: string }[];
  source?: { title: string; url: string };
  phase: 'pending' | 'complete' | 'interrupted' | 'failed';
};
type Call = {
  id: string;
  session: string;
  recovering?: boolean;
  epoch: string;
  key: string;
  agent: AgentHandle;
  timer: ReturnType<typeof setTimeout>;
  starting?: Promise<string>;
  events: VoiceEvent[];
  controller: AbortController;
};
export function createCalls(
  sessions: Map<string, Session>,
  origin: string,
  makeAgent: (
    ...args: Parameters<typeof createAgent>
  ) => AgentHandle = createAgent,
  env = process.env,
  tunnel = temporaryOrigin,
) {
  const app = new Hono();
  const active = new Map<string, Call>();
  const limit = z.coerce
    .number()
    .int()
    .min(1)
    .max(100)
    .catch(1)
    .parse(env.DOCVOICE_MAX_CALLS);
  async function stop(call: Call, reason = 'hangup') {
    if (!active.delete(call.id)) return;
    if (process.env.DOCVOICE_METRICS === '1')
      console.log('voice stopped', reason);
    clearTimeout(call.timer);
    call.controller.abort();
    for (const e of call.events)
      if (e.phase === 'pending') e.phase = 'interrupted';
    if (!call.starting) return;
    try {
      await call.starting;
    } catch {
      /* A failed restart may still own a remote agent. */
    }
    try {
      await call.agent.stop();
    } catch {
      try {
        await call.agent.stop();
      } catch {
        console.warn('Agent stop failed, awaiting idle timeout');
      }
    }
  }
  app.use(
    '*',
    cors({ origin, allowMethods: ['POST'], allowHeaders: ['Content-Type'] }),
    async (c, next) => {
      c.header('Cache-Control', 'no-store');
      if (
        c.req.header('Origin') !== origin ||
        c.req.header('Content-Type') !== 'application/json'
      )
        return c.json({ error: 'invalid origin or content type' }, 403);
      await next();
    },
  );
  app.post('/prepare', async (c) => {
    const parsed = callInput.safeParse(await c.req.json().catch(() => null));
    if (!parsed.success) return c.json({ error: 'Invalid session.' }, 400);
    const { session, page } = parsed.data;
    const appId = env.NEXT_PUBLIC_AGORA_APP_ID,
      cert = env.NEXT_AGORA_APP_CERTIFICATE;
    if (!appId || !cert)
      return c.json(
        { error: 'Configure the Agora App ID and certificate first.' },
        503,
      );
    const base = env.DOCVOICE_CALLBACK_ORIGIN;
    const hosts =
      !protectedMode() && !base && env.DOCVOICE_TEMPORARY_KNOWN_HOSTS;
    if (
      !hosts &&
      (!base ||
        !URL.canParse(base) ||
        !base.startsWith('https://') ||
        new URL(base).origin !== base)
    )
      return c.json(
        {
          error:
            'Voice requires a public HTTPS callback. Text chat is available.',
        },
        503,
      );
    if (
      active.size >= (base ? limit : 1) ||
      Array.from(active.values()).some((call) => call.session === session)
    )
      return c.json({ error: 'Hang up the current call first.' }, 409);
    for (const [id, state] of sessions)
      if (!state.busy && state.expires < Date.now()) sessions.delete(id);
    if (!sessions.has(session) && sessions.size >= 100)
      return c.json({ error: 'Too many sessions. Try again later.' }, 429);
    const state: Session = sessions.get(session) ?? {
      turns: [],
      busy: false,
      page,
      expires: 0,
    };
    const owner = principal(c.req.header('X-Docvoice-User'));
    if (sessions.has(session) && state.owner !== owner)
      return c.json({ error: 'unknown session' }, 404);
    state.owner = owner;
    if (state.locale && state.locale !== parsed.data.locale)
      return c.json({ error: 'language mismatch' }, 409);
    state.locale = parsed.data.locale;
    if (state.busy)
      return c.json({ error: 'Wait for the current reply to finish.' }, 409);
    const { id, channel, key, uid, agentUid, token } = issueTicket(appId, cert);
    let handle: AgentHandle | undefined;
    let retries = 0;
    let link: AbortController | undefined;
    const agent: AgentHandle = {
      async start() {
        const controller = new AbortController();
        link = controller;
        const signal = AbortSignal.any([
          controller.signal,
          call.controller.signal,
        ]);
        const endpoint = hosts
          ? await tunnel(hosts, signal, () => {
              if (!signal.aborted) recover();
            })
          : base;
        signal.throwIfAborted();
        handle = makeAgent(
          channel,
          call.key,
          endpoint + callbackPath,
          appId,
          cert,
          uid,
          agentUid,
        );
        return handle.start();
      },
      async stop() {
        link?.abort();
        await handle?.stop();
        handle = undefined;
      },
    };
    // Keep the browser's RTC channel, mic, mute state and server conversation.
    // The replacement engine starts numbering turns from scratch.
    function recover() {
      if (call.controller.signal.aborted) return;
      if (call.recovering || ++retries > 4) {
        void stop(call, 'callback_unavailable');
        return;
      }
      call.recovering = true;
      call.key = crypto.randomUUID();
      call.epoch = crypto.randomUUID();
      link?.abort();
      state.cancel?.abort();
      if (process.env.DOCVOICE_METRICS === '1')
        console.log('voice callback reconnect', retries);
      const old = call.starting;
      call.starting = (async () => {
        await old;
        await agent.stop();
        call.controller.signal.throwIfAborted();
        const result = await agent.start();
        call.recovering = false;
        return result;
      })();
      void call.starting.catch(() => stop(call, 'callback_reconnect_failed'));
    }
    state.page = page;
    state.expires = Date.now() + 900000;
    sessions.set(session, state);
    const call: Call = {
      session,
      epoch: id,
      id,
      key,
      agent,
      controller: new AbortController(),
      events: [],
      timer: setTimeout(
        () => void stop(call, 'duration_limit'),
        lifetime * 1000,
      ),
    };
    active.set(id, call);
    return c.json({
      id,
      channel,
      token,
      appId,
      uid,
      agentUid,
      lifetime,
      temporary: Boolean(hosts),
    });
  });
  app.on('POST', ['/start', '/stop', '/events'], async (c) => {
    const id = address.safeParse(await c.req.json().catch(() => null)).data?.id;
    const call = id && active.get(id);
    if (
      !call ||
      call.id !== id ||
      sessions.get(call.session)?.owner !==
        principal(c.req.header('X-Docvoice-User'))
    )
      return c.json(
        { error: 'Call ended. Continue in text or call again.' },
        404,
      );
    if (c.req.path.endsWith('/stop')) {
      await stop(call);
      return c.json({ events: call.events });
    }
    if (c.req.path.endsWith('/start')) {
      try {
        call.starting ??= call.agent.start();
        await call.starting;
      } catch (error) {
        console.warn(
          'Agent join failed',
          (error as { statusCode?: number })?.statusCode,
        );
        await stop(call);
        return c.json(
          { error: 'Call failed. Check your callback and try again.' },
          502,
        );
      }
    }
    return c.json({ events: call.events, recovering: !!call.recovering });
  });
  return {
    app,
    authenticate: (auth?: string) =>
      Array.from(active.values()).find(
        (call) => call.starting && auth === `Bearer ${call.key}`,
      ),
  };
}
