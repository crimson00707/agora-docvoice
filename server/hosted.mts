import { preview } from './preview.mts';
const env = process.env;
if (
  !env.DOCVOICE_MODEL_KEY ||
  !env.DOCVOICE_MODEL ||
  !env.DOCVOICE_MODEL_URL?.startsWith('https://')
)
  throw Error('Hosted preview requires a secure model endpoint, model and key');
env.DOCVOICE_CALLBACK_ORIGIN ||= env.RENDER_EXTERNAL_URL;
if (
  !env.DOCVOICE_CALLBACK_ORIGIN ||
  !env.NEXT_PUBLIC_AGORA_APP_ID ||
  !env.NEXT_AGORA_APP_CERTIFICATE
)
  throw Error('Missing voice configuration');
env.DOCVOICE_PROXY_SECRET ||= crypto.randomUUID();
const server = Bun.serve({
  hostname: '0.0.0.0',
  port: Number(env.PORT || 10000),
  idleTimeout: 75,
  fetch: preview().fetch,
});
console.log('DocVoice preview listening', server.port);
