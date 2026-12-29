import assert from 'node:assert/strict';
import { preview } from './preview.mts';
import { createApp } from './server.mts';

const origin = 'https://preview.example.org';
const code = crypto.randomUUID();
Object.assign(process.env, {
  DOCVOICE_UI_ORIGIN: origin,
  DOCVOICE_PUBLIC_PREVIEW: 'false',
  DOCVOICE_INVITE: code,
  DOCVOICE_PROXY_SECRET: crypto.randomUUID(),
  DOCVOICE_CALLBACK_ORIGIN: 'https://voice.example.org',
  NEXT_PUBLIC_AGORA_APP_ID: 'a'.repeat(32),
  NEXT_AGORA_APP_CERTIFICATE: 'b'.repeat(32),
});
let key = '',
  stopped = false;
const app = preview(
  createApp(
    {
      retrieve: async () => undefined,
      answer: async function* () {
        yield 'Test answer.';
      },
      decide: async () => ({ action: 'ask', clarification: 'What platform?' }),
    },
    (_channel, secret, url) => {
      assert.equal(
        url,
        'https://voice.example.org/api/convoai/chat/completions',
      );
      key = secret;
      return {
        start: async () => 'agent',
        stop: async () => {
          stopped = true;
        },
      };
    },
  ),
);
const post = (path: string, body: object, cookie = '', from = origin) =>
  app.request('/docvoice/' + path, {
    method: 'POST',
    headers: {
      Origin: from,
      Cookie: cookie,
      'Content-Type': 'application/json',
      'X-Docvoice-User': 'fake',
      'X-Docvoice-Proxy': 'fake',
    },
    body: JSON.stringify(body),
  });
const login = async () => {
  const result = await post('access', { code });
  assert.equal(result.status, 204);
  const header = result.headers.get('set-cookie')!;
  assert.match(header, /HttpOnly/i);
  assert.match(header, /Secure/i);
  return header.split(';')[0];
};
assert.equal((await post('access', { code: 'wrong' })).status, 401);
assert.equal(
  (await post('access', { code }, '', 'https://elsewhere.example.org')).status,
  403,
);
const first = await login(),
  second = await login();
const session = crypto.randomUUID(),
  page = '/en/introduction';
const message = {
  session,
  page,
  question: 'What is the default idle_timeout?',
};
assert.equal((await post('chat', message)).status, 401);
assert.equal((await post('chat', message, first + 'x')).status, 401);
const response = await post('chat', message, first);
assert.equal(response.status, 200);
assert.match(await response.text(), /"done":true/);
assert.equal((await post('chat', message, second)).status, 404);
const prepared = await post('voice/prepare', { session, page }, first);
assert.equal(prepared.status, 200);
const { id } = (await prepared.json()) as { id: string };
assert.equal((await post('voice/start', { id }, second)).status, 404);
assert.equal((await post('voice/start', { id }, first)).status, 200);
const callback = () =>
  app.request('/api/convoai/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + key,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      stream: true,
      messages: [{ role: 'user', content: 'What about the minimum?' }],
    }),
  });
const voice = await callback();
assert.equal(voice.status, 200);
assert.match(await voice.text(), /\[DONE\]/);
assert.equal((await post('voice/stop', { id }, first)).status, 200);
assert.ok(stopped);
assert.equal((await callback()).status, 401);
console.log('Preview access, isolation, callback and hangup passed');

process.env.DOCVOICE_PUBLIC_PREVIEW = 'true';
delete process.env.DOCVOICE_INVITE;
const openApp = preview();
const guest = async (from = origin) =>
  openApp.request('/docvoice/access', {
    method: 'POST',
    headers: { Origin: from },
    body: '{}',
  });
assert.equal((await guest('https://elsewhere.example.org')).status, 403);
const guestCookie = async () => {
  const response = await guest();
  assert.equal(response.status, 204);
  return response.headers.get('set-cookie')!.split(';')[0];
};
const visitor = await guestCookie();
assert.notEqual(visitor, await guestCookie());
for (const cookie of [visitor, visitor + 'x', '']) {
  const status = await openApp.request('/docvoice/status', {
    headers: { Cookie: cookie },
  });
  assert.equal(status.status, cookie === visitor ? 204 : 401);
}
console.log('Public guest sessions and origin checks passed');
