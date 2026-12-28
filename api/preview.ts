// Only the web widget uses this proxy. Agora calls the stateful host directly.
const route =
  /^\/docvoice\/(access|status|chat|rtc\.js|captions\.js|voice\/(prepare|start|stop|events))$/;
export async function forward(request: Request, send: typeof fetch = fetch) {
  const backend = process.env.DOCVOICE_BACKEND;
  if (!backend?.startsWith('https://') || new URL(backend).origin !== backend)
    return new Response('Missing preview backend', { status: 503 });
  const url = new URL(request.url);
  const path =
    url.pathname === '/api/preview'
      ? '/docvoice/' + url.searchParams.get('route')
      : url.pathname;
  if (!route.test(path)) return new Response(null, { status: 404 });
  const post = request.method === 'POST';
  if (!post && request.method !== 'GET')
    return new Response(null, { status: 405 });
  const headers = new Headers();
  const cookie = request.headers
    .get('cookie')
    ?.split(/;\s*/)
    .find((x) => x.startsWith('__Host-docvoice='));
  if (cookie) headers.set('cookie', cookie);
  let body;
  if (post) {
    const origin = request.headers.get('origin');
    if (!origin || origin !== url.origin)
      return new Response(null, { status: 403 });
    headers.set('origin', origin);
    headers.set('content-type', 'application/json');
    body = await request.arrayBuffer();
    if (body.byteLength > 65536) return new Response(null, { status: 413 });
  }
  const response = await send(backend + path, {
    headers,
    method: request.method,
    body,
    redirect: 'error',
    signal: request.signal,
  });
  const output = new Headers({
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  const type = response.headers.get('content-type');
  if (type) output.set('content-type', type);
  const session = response.headers.get('set-cookie');
  if (path === '/docvoice/access' && session?.startsWith('__Host-docvoice='))
    output.set('set-cookie', session);
  return new Response(response.body, {
    status: response.status,
    headers: output,
  });
}
export default { fetch: (request: Request) => forward(request) };
