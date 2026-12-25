import relay from './relay.mts';
import api from './server.mts';

const model = new URL(
  process.env.DOCVOICE_MODEL_URL || 'http://127.0.0.1:8091/v1',
);
if (
  model.protocol !== 'https:' &&
  !['localhost', '127.0.0.1', '[::1]'].includes(model.hostname)
)
  throw new Error('Use HTTPS for remote model providers.');
const listener = Bun.serve(api);
if (process.env.DOCVOICE_CALLBACK_ORIGIN) Bun.serve(relay);
console.log(`DocVoice API listening at ${listener.url}`);
if (
  !process.env.NEXT_PUBLIC_AGORA_APP_ID ||
  !process.env.NEXT_AGORA_APP_CERTIFICATE ||
  !(
    process.env.DOCVOICE_CALLBACK_ORIGIN ||
    process.env.DOCVOICE_TEMPORARY_KNOWN_HOSTS
  )
)
  console.log('Text only. See README.md for voice configuration.');
