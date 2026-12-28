// Local-only smoke test. Always construct a new handler and share only ciphertext.
import { cloud } from '../server/cloud.mts';
import { route } from '../server/handler.mts';
import type { Storage } from '../server/state.mts';
const local = 'http://127.0.0.1:3211',
  origin = 'https://test.example.org';
const code = crypto.randomUUID();
Object.assign(process.env, {
  DOCVOICE_INVITE: code,
  DOCVOICE_PROXY_SECRET: crypto.randomUUID(),
  DOCVOICE_UI_ORIGIN: origin,
});
delete process.env.NEXT_AGORA_APP_CERTIFICATE;
let record: { data: Buffer; etag: string } | null = null;
const storage: Storage = {
  async read() {
    return record;
  },
  async write(_, data, etag) {
    if (etag !== record?.etag) return false;
    record = { data, etag: crypto.randomUUID() };
    return true;
  },
};
Bun.serve({
  hostname: '127.0.0.1',
  port: 3211,
  idleTimeout: 90,
  async fetch(req) {
    const path = new URL(req.url).pathname;
    if (
      req.headers.get('host') !== '127.0.0.1:3211' ||
      (req.method === 'POST' && req.headers.get('origin') !== local)
    )
      return new Response(null, { status: 403 });
    if (path === '/') return new Response(Bun.file('example/dist/index.html'));
    if (path === '/open')
      return Response.redirect(local + '/#invite=' + code, 302);
    if (/^\/(assets\/[\w.-]+|docvoice\/(rtc|captions)\.js)$/.test(path))
      return new Response(Bun.file('example/dist' + path));
    if (!path.startsWith('/docvoice/'))
      return new Response(null, { status: 404 });
    const headers = new Headers(req.headers);
    headers.set('origin', origin);
    return route(
      new Request(
        origin + '/api/preview?route=' + encodeURIComponent(path.slice(10)),
        {
          method: req.method,
          headers,
          body: req.method === 'POST' ? await req.arrayBuffer() : undefined,
          signal: req.signal,
        },
      ),
      cloud(storage),
    );
  },
});
console.log(local + '/open');
