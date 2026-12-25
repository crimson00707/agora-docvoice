import type { MiddlewareHandler } from 'hono';

// Only accept identity from a trusted, authenticated same-origin reverse proxy.
// The proxy must overwrite both headers. No browser-provided identity is trusted.
export function protectedMode() {
  return (
    process.env.DOCVOICE_GATEWAY === 'required' ||
    process.env.NODE_ENV === 'production' ||
    process.env.DOCVOICE_UI_ORIGIN?.startsWith('https://')
  );
}
export function access(origin: string): MiddlewareHandler {
  const buckets = new Map<string, { end: number; count: number }>();
  return async (c, next) => {
    if (!protectedMode() || c.req.path === '/api/convoai/chat/completions')
      return next();
    const key = process.env.DOCVOICE_PROXY_SECRET;
    const owner = c.req.header('X-Docvoice-User');
    if (
      !origin.startsWith('https://') ||
      !key ||
      key.length < 32 ||
      c.req.header('X-Docvoice-Proxy') !== key ||
      !owner ||
      owner.length > 200
    )
      return c.json({ error: 'unauthorized' }, 401);
    if (c.req.method === 'POST' && c.req.header('Origin') !== origin)
      return c.json({ error: 'invalid origin' }, 403);
    const now = Date.now();
    for (const [k, b] of buckets) if (b.end <= now) buckets.delete(k);
    const poll = c.req.path === '/voice/events';
    const id = JSON.stringify([owner, poll]);
    if (!buckets.has(id) && buckets.size >= 1000)
      return c.json({ error: 'busy' }, 429);
    const bucket = buckets.get(id) ?? { end: now + 60000, count: 0 };
    buckets.set(id, bucket);
    if (++bucket.count > (poll ? 420 : 60) && c.req.path !== '/voice/stop')
      return c.json({ error: 'rate limited' }, 429);
    return next();
  };
}
export function principal(user?: string) {
  return protectedMode() ? user : undefined;
}
