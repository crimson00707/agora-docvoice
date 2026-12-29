import { createHmac, timingSafeEqual } from 'node:crypto';
import { Hono } from 'hono';
import { getCookie, setCookie } from 'hono/cookie';
import { bodyLimit } from 'hono/body-limit';
import { createRelay } from './relay.mts';
import { createApp } from './server.mts';

const cookie = '__Host-docvoice';
const lifetime = 8 * 3600;
const equal = (a: string, b: string) => {
  const x = Buffer.from(a),
    y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

// Authenticate browser requests before loading any conversation data.
export function preview(
  api: Pick<ReturnType<typeof createApp>, 'request'> = createApp(),
) {
  const origin = process.env.DOCVOICE_UI_ORIGIN;
  const proxy = process.env.DOCVOICE_PROXY_SECRET;
  const publicPreview = process.env.DOCVOICE_PUBLIC_PREVIEW === 'true';
  const invite = publicPreview
    ? 'public-preview-v1'
    : process.env.DOCVOICE_INVITE;
  if (
    !origin?.startsWith('https://') ||
    new URL(origin).origin !== origin ||
    !proxy ||
    proxy.length < 32 ||
    !invite ||
    (!publicPreview && !/^[a-zA-Z0-9_-]{32,128}$/.test(invite)) ||
    invite === proxy
  )
    throw Error(
      'Configure a canonical HTTPS UI origin and two distinct preview secrets',
    );
  const sign = (value: string) =>
    createHmac('sha256', proxy)
      .update(invite + '|' + value)
      .digest('base64url');
  const app = new Hono();
  app.get('/health', (c) => c.text('ok'));
  app.use('*', bodyLimit({ maxSize: 65536 }));
  app.route(
    '/',
    createRelay((path, init) => api.request(path, init)),
  );
  let minute = 0,
    messages = 0,
    calls = 0;
  app.use('/docvoice/*', async (c, next) => {
    c.header('Cache-Control', 'private, no-store');
    if (c.req.method === 'POST' && c.req.header('Origin') !== origin)
      return c.text('Forbidden', 403);
    await next();
  });
  app.post('/docvoice/access', async (c) => {
    const code = (await c.req.json<{ code?: unknown }>().catch(() => null))
      ?.code;
    if (!publicPreview && (typeof code !== 'string' || !equal(code, invite)))
      return c.text('Invalid invitation', 401);
    const value = crypto.randomUUID() + '.' + (Date.now() + lifetime * 1000);
    setCookie(c, cookie, value + '.' + sign(value), {
      httpOnly: true,
      secure: true,
      sameSite: 'Strict',
      path: '/',
      maxAge: lifetime,
    });
    return c.body(null, 204);
  });
  app.all('/docvoice/*', async (c) => {
    const [owner, expires, mac, extra] = (getCookie(c, cookie) ?? '').split(
      '.',
    );
    if (
      !owner ||
      !(Number(expires) > Date.now()) ||
      !mac ||
      extra !== undefined ||
      !equal(sign(owner + '.' + expires), mac)
    )
      return c.text('Session required', 401);
    const path = c.req.path.slice('/docvoice'.length);
    if (path === '/status' && c.req.method === 'GET') return c.body(null, 204);
    const post = c.req.method === 'POST';
    if (
      !(post
        ? /^\/(chat|voice\/(prepare|start|stop|events))$/.test(path)
        : c.req.method === 'GET' && /^\/(rtc|captions)\.js$/.test(path))
    )
      return c.notFound();
    const now = Math.floor(Date.now() / 60000);
    if (now !== minute) {
      minute = now;
      messages = 0;
      calls = 0;
    }
    if (
      (path === '/chat' && ++messages > 40) ||
      (path === '/voice/prepare' && ++calls > 4)
    )
      return c.text('Preview limit reached', 429);
    return api.request(path, {
      method: c.req.method,
      signal: c.req.raw.signal,
      headers: {
        'X-Docvoice-Proxy': proxy,
        'X-Docvoice-User': owner,
        Origin: origin,
        'Content-Type': 'application/json',
      },
      body: post ? await c.req.arrayBuffer() : undefined,
    });
  });
  return app;
}
