import { cloud } from './cloud.mts';
import { privateBlob } from './state.mts';
import { callbackPath } from './calls.mts';

export function route(request: Request, app: ReturnType<typeof cloud>) {
  const url = new URL(request.url);
  if (url.pathname === '/api/preview') {
    const path = url.searchParams.get('route') ?? '';
    if (
      !/^(?:access|status|chat|voice\/(?:prepare|start|events|stop)|callback)$/.test(
        path,
      )
    )
      return new Response(null, { status: 404 });
    url.pathname = path === 'callback' ? callbackPath : '/docvoice/' + path;
  }
  url.search = '';
  return app.fetch(new Request(url, request));
}
let handler: ReturnType<typeof cloud> | undefined;
export default {
  fetch(request: Request) {
    const env = process.env;
    if (
      !env.DOCVOICE_UI_ORIGIN?.startsWith('https://') ||
      (env.DOCVOICE_PUBLIC_PREVIEW !== 'true' && !env.DOCVOICE_INVITE) ||
      !env.DOCVOICE_PROXY_SECRET ||
      !env.DOCVOICE_MODEL_KEY ||
      !env.DOCVOICE_MODEL ||
      !env.DOCVOICE_MODEL_URL?.startsWith('https://') ||
      !env.BLOB_READ_WRITE_TOKEN
    )
      return new Response('Preview not configured', { status: 503 });
    handler ??= cloud(privateBlob);
    return route(request, handler);
  },
};
