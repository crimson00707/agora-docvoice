import assert from 'node:assert/strict';
import { preview } from './preview.mts';
import { createApp } from './server.mts';

const origin = 'https://preview.example.org';
const code = crypto.randomUUID();
Object.assign(process.env, {
  DOCVOICE_UI_ORIGIN: origin,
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

import { forward } from '../api/preview.ts';
process.env.DOCVOICE_BACKEND = 'https://voice.example.org';
const send = Object.assign(
  async (url: RequestInfo | URL, init?: RequestInit) => {
    const req = new Request(url, init);
    assert.equal(req.headers.get('authorization'), null);
    assert.doesNotMatch(req.headers.get('cookie') ?? '', /other/);
    return app.fetch(req);
  },
  { preconnect: fetch.preconnect },
);
const viaProxy = (path: string, body?: object, cookie = '') =>
  forward(
    new Request(origin + path, {
      method: body ? 'POST' : 'GET',
      headers: {
        Origin: origin,
        Authorization: 'private',
        Cookie: 'other=private; ' + cookie,
      },
      body: body ? JSON.stringify(body) : undefined,
    }),
    send,
  );
const access = await viaProxy('/api/preview?route=access', { code });
assert.equal(access.status, 204);
const browser = access.headers.get('set-cookie')!.split(';')[0];
assert.equal(
  (await viaProxy('/docvoice/status', undefined, browser)).status,
  204,
);
assert.equal(
  (await viaProxy('/docvoice/voice/events', { id }, browser)).status,
  404,
);
assert.equal((await viaProxy('/api/preview?route=../health')).status, 404);
for (const path of ['/docvoice/captions.js', '/docvoice/rtc.js']) {
  const script = await viaProxy(path, undefined, browser);
  assert.equal(script.status, 200);
  assert.match(script.headers.get('content-type') ?? '', /javascript/);
  assert.ok((await script.text()).length > 10000);
}
console.log(
  'Proxy cookie isolation, rewritten paths and voice SDK bundles passed',
);
