import { AgoraClient, Area } from 'agora-agents';
import { Hono } from 'hono';
import { HTTPException } from 'hono/http-exception';
import { z } from 'zod';
import {
  callbackPath,
  callInput,
  createAgent,
  issueTicket,
  type Session,
} from './calls.mts';
import { createApp } from './server.mts';
import { preview } from './preview.mts';
import { store, type Storage, type State, type ActiveCall } from './state.mts';

const idSchema = z.string().uuid();
function fail(
  status: 400 | 401 | 404 | 409 | 429 | 503,
  message: string,
): never {
  throw new HTTPException(status, { message });
}
function limit(s: State, kind: 'calls' | 'messages') {
  const minute = Math.floor(Date.now() / 60000);
  if (s.limits?.minute !== minute) s.limits = { minute, messages: 0, calls: 0 };
  if (++s.limits[kind] > (kind === 'calls' ? 4 : 40))
    fail(429, 'Preview limit reached.');
}
function owned(s: State, id: string, owner: string) {
  const call = s.call;
  if (!call || call.id !== id || s.sessions[call.session]?.owner !== owner)
    fail(404, 'Call ended. Continue in text or call again.');
  return call;
}

export function cloud(
  storage: Storage,
  options: {
    qa?: Parameters<typeof createApp>[0];
    start?: (call: ActiveCall) => Promise<string>;
    stop?: (agentId: string) => Promise<void>;
  } = {},
) {
  const env = process.env;
  const origin = env.DOCVOICE_UI_ORIGIN!;
  const db = store(storage, env.DOCVOICE_PROXY_SECRET ?? '');
  const appId = env.NEXT_PUBLIC_AGORA_APP_ID,
    cert = env.NEXT_AGORA_APP_CERTIFICATE;
  const stop =
    options.stop ??
    (async (agentId: string) => {
      await new AgoraClient({
        area: Area.US,
        appId: appId!,
        appCertificate: cert!,
      }).stopAgent(agentId);
    });
  const start =
    options.start ??
    (async (call: ActiveCall) =>
      createAgent(
        call.channel,
        call.key,
        origin + callbackPath,
        appId!,
        cert!,
        call.uid,
        call.agentUid,
      ).start());
  // Mounted behind preview() only. Browser identity headers are replaced there.
  const app = new Hono();
  app.onError((err, c) => {
    if (err instanceof HTTPException)
      return c.json({ error: err.message }, err.status);
    // Do not log provider error messages, which can include credentials or input.
    const reason =
      err.message === 'Concurrent state update' ? 'ConcurrentUpdate' : err.name;
    console.warn(
      'DocVoice request failed',
      c.req.path,
      reason,
      err.stack
        ?.split('\n')
        .slice(1, 3)
        .map((l) => l.match(/handler.js:\d+:\d+/)?.[0])
        .join(' '),
    );
    return c.json({ error: 'Preview unavailable. Please retry.' }, 503);
  });
  app.post('/voice/prepare', async (c) => {
    const input = callInput.safeParse(await c.req.json().catch(() => null));
    if (!input.success) fail(400, 'Invalid session.');
    if (!appId || !cert) fail(503, 'Voice is not configured.');
    const owner = c.req.header('X-Docvoice-User')!;
    const { session, page } = input.data;
    const { key, ...ticket } = issueTicket(appId, cert);
    await db.update((s) => {
      if (s.call)
        fail(409, 'A call is already in progress. Please try again later.');
      const old = s.sessions[session];
      if (old && old.owner !== owner) fail(404, 'Unknown session.');
      if (old?.generation) fail(409, 'Wait for the current reply.');
      if (!old && Object.keys(s.sessions).length >= 20)
        fail(429, 'Preview is busy.');
      limit(s, 'calls');
      s.sessions[session] = {
        ...old,
        owner,
        page,
        turns: old?.turns ?? [],
        expires: Date.now() + 900000,
        busy: false,
        locale: 'en',
      };
      const { id, channel, uid, agentUid } = ticket;
      s.call = {
        id,
        channel,
        uid,
        agentUid,
        key,
        session,
        events: [],
        expires: Date.now() + 60000,
      };
    });
    return c.json({ ...ticket, temporary: false, pollMs: 1200 });
  });
  app.on(
    'POST',
    ['/voice/start', '/voice/events', '/voice/stop'],
    async (c) => {
      const owner = c.req.header('X-Docvoice-User')!;
      const id = idSchema.safeParse(
        (await c.req.json<{ id?: string }>().catch(() => null))?.id,
      ).data;
      if (!id) fail(400, 'Invalid call.');
      if (c.req.path === '/voice/events')
        return c.json({ events: owned(await db.read(), id, owner).events });
      if (c.req.path === '/voice/stop') {
        const call = await db.update((s) => {
          const call = owned(s, id, owner);
          const session = s.sessions[call.session];
          delete session.generation;
          delete session.deadline;
          delete session.turn;
          delete s.call;
          return call;
        });
        if (call.agentId) {
          const agentId = call.agentId;
          await stop(agentId).catch(() => stop(agentId));
        }
        return c.json({ events: call.events });
      }
      const call = await db.update((s) => {
        const call = owned(s, id, owner);
        if (call.starting || call.agentId) fail(409, 'Call already started.');
        call.starting = true;
        return call;
      });
      let agentId: string | undefined;
      try {
        agentId = await start(call);
        await db.update((s) => {
          const current = owned(s, id, owner);
          current.agentId = agentId;
          current.expires = Date.now() + 600000;
          delete current.starting;
        });
      } catch {
        if (agentId) await stop(agentId).catch(() => {});
        await db.update((s) => {
          if (s.call?.id === id) delete s.call;
        });
        fail(503, 'Unable to start the call. Please retry.');
      }
      return c.json({ events: [] });
    },
  );

  app.on('POST', ['/chat', callbackPath], async (c) => {
    const voice = c.req.path === callbackPath;
    const owner = c.req.header('X-Docvoice-User');
    const body = await c.req
      .json<{ session?: string; messages?: { turn_id?: string | number }[] }>()
      .catch(() => null);
    const turnId = Array.isArray(body?.messages)
      ? body.messages.at(-1)?.turn_id
      : undefined;
    const requested = idSchema.safeParse(body?.session).data;
    if (!voice && !requested) fail(400, 'Invalid session.');
    const generation = crypto.randomUUID();
    const { id, session, call } = await db.update((s) => {
      const call = voice ? s.call : undefined;
      if (
        voice &&
        (!call ||
          (!call.agentId && !call.starting) ||
          c.req.header('Authorization') !== 'Bearer ' + call.key)
      )
        fail(401, 'Unauthorized.');
      const id = call?.session ?? requested!;
      const old = s.sessions[id];
      if (!voice && old && old.owner !== owner) fail(404, 'Unknown session.');
      if (!voice && (old?.generation || s.call?.session === id))
        fail(409, 'Conversation is busy.');
      if (!old && Object.keys(s.sessions).length >= 20)
        fail(429, 'Preview is busy.');
      if (
        call &&
        turnId != null &&
        (old?.turn === turnId || call.events.some((e) => e.turnId === turnId))
      )
        fail(409, 'Duplicate turn.');
      limit(s, 'messages');
      const session: Session = old
        ? { ...old, busy: false }
        : {
            owner,
            page: '/',
            busy: false,
            turns: [],
            expires: Date.now() + 900000,
          };
      s.sessions[id] = {
        ...session,
        generation,
        turn: turnId,
        deadline: Date.now() + 75000,
      };
      return { id, session, call };
    });
    const sessions = new Map([[id, session]]);
    const controller = new AbortController();
    const core = createApp(options.qa, undefined, {
      sessions,
      voice: call && { ...call, epoch: call.id, controller },
    });
    const response = await core.request(c.req.path, {
      method: 'POST',
      headers: c.req.raw.headers,
      body: JSON.stringify(body),
      signal: c.req.raw.signal,
    });
    const finish = async (save: boolean) =>
      db.update((s) => {
        const current = s.sessions[id];
        if (current?.generation !== generation) return false;
        delete current.generation;
        delete current.deadline;
        delete current.turn;
        if (save && (!call || s.call?.id === call.id)) {
          const { cancel, ...saved } = session;
          s.sessions[id] = { ...saved, busy: false };
          delete s.sessions[id].generation;
          delete s.sessions[id].deadline;
          delete s.sessions[id].turn;
          if (call && s.call?.id === call.id) s.call.events = call.events;
        }
        return true;
      });
    if (!response.ok || !response.body) {
      await finish(false);
      return response;
    }
    // Stream deltas immediately. Commit history before exposing the final marker.
    const reader = response.body.getReader();

    const stream = new ReadableStream<Uint8Array>({
      async pull(out) {
        try {
          const { done, value } = await reader.read();
          if (done) {
            await finish(false);
            out.close();
          } else if (
            new TextDecoder()
              .decode(value)
              .startsWith(voice ? 'data: [DONE]' : '{"done":true')
          ) {
            while (!(await reader.read()).done) {}
            if (await finish(true)) out.enqueue(value);
            out.close();
          } else out.enqueue(value);
        } catch (e) {
          await finish(false).catch(() => {});
          out.error(e);
        }
      },
      async cancel() {
        controller.abort();
        await reader.cancel().catch(() => {});
        await finish(false);
      },
    });
    return new Response(stream, { headers: response.headers });
  });
  return preview(app);
}
