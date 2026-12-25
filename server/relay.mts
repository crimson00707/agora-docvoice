// Only this loopback listener is intended for an HTTPS reverse proxy.
import { Hono } from 'hono';
import { bodyLimit } from 'hono/body-limit';

// An embedded relay must use the instance that owns the call's in-memory key.
export function createRelay(
  dispatch: (path: string, init: RequestInit) => Response | Promise<Response>,
) {
  const relay = new Hono();
  const path = '/api/convoai/chat/completions';
  relay.post(path, bodyLimit({ maxSize: 64 * 1024 }), async (c) => {
    const authorization = c.req.header('Authorization');
    if (!authorization || !/^Bearer [a-f0-9-]{36}$/.test(authorization))
      return c.body(null, 401);
    return dispatch(path, {
      method: 'POST',
      redirect: 'error',
      signal: c.req.raw.signal,
      headers: {
        authorization,
        'Content-Type': 'application/json',
        'X-Docvoice-Relay': '1',
      },
      body: await c.req.arrayBuffer(),
    });
  });
  return relay;
}
const relay = createRelay((path, init) =>
  fetch(`http://127.0.0.1:${process.env.DOCVOICE_PORT || 8892}${path}`, init),
);
export default {
  hostname: '127.0.0.1',
  port: Number(process.env.DOCVOICE_RELAY_PORT || 8893),
  idleTimeout: 70,
  fetch: relay.fetch,
};
