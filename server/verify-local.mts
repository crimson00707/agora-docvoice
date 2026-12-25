import assert from 'node:assert/strict';
import { answer } from './answer.mts';
import { newTopic } from './context.mts';
import { createRelay } from './relay.mts';
import { createApp } from './server.mts';

const origin = 'http://127.0.0.1:3210';
const session = crypto.randomUUID();
const body = {
  session,
  page: '/en/introduction',
  locale: 'en',
  question: 'Hello',
};
let touched = false;
const app = createApp({
  answer,
  retrieve: async () => {
    touched = true;
    return undefined;
  },
  decide: async () => {
    touched = true;
    return { action: 'ask' };
  },
});
const post = (data: object, path = '/chat', site = origin) =>
  app.request(path, {
    method: 'POST',
    headers: { Origin: site, 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
assert.equal((await post({ ...body, locale: 'zh-CN' })).status, 400);
assert.equal(
  (await post({ ...body, page: '/zh-CN/introduction' })).status,
  400,
);
assert.equal(
  (await post({ ...body, locale: 'zh-CN' }, '/voice/prepare')).status,
  400,
);
assert.equal((await post(body, '/chat', 'https://example.org')).status, 403);
assert.match(
  await (await post({ ...body, question: ',' })).text(),
  /repeat your question/,
);
assert.match(await (await post(body)).text(), /Which Agora feature/);
assert.equal(touched, false);
assert.equal(
  newTopic("Okay, let's switch topics. How do I create an agent?"),
  'How do I create an agent?',
);
assert.equal(newTopic('Switch topics.'), '');
assert.equal(newTopic('Can the SDK switch cameras?'), undefined);
const relay = createRelay((path, init) => app.request(path, init));
assert.equal((await relay.request('/chat', { method: 'POST' })).status, 404);
assert.equal(
  (
    await relay.request('/api/convoai/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${crypto.randomUUID()}` },
    })
  ).status,
  401,
);
console.log('Passed locale, origin, guard, topic and callback checks.');
