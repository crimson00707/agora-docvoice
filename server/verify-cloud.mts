import assert from 'node:assert/strict';
import { route } from '../server/handler.mts';
import { cloud } from './cloud.mts';
import { blobRevision, store, type Storage } from './state.mts';
import { answer } from './answer.mts';
const revision = '"0123456789abcdef0123456789abcdef"';
assert.equal(blobRevision('W/' + revision), revision);
assert.equal(blobRevision(revision), revision);
assert.throws(() => blobRevision(''));
const origin = 'https://test.example.org';
const code = crypto.randomUUID(),
  secret = crypto.randomUUID();
Object.assign(process.env, {
  DOCVOICE_INVITE: code,
  DOCVOICE_UI_ORIGIN: origin,
  DOCVOICE_PROXY_SECRET: secret,
  NEXT_PUBLIC_AGORA_APP_ID: 'a'.repeat(32),
  NEXT_AGORA_APP_CERTIFICATE: 'b'.repeat(32),
});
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
const db = store(storage, secret);
let key = '',
  stopped = '',
  started = 0;
function instance() {
  return cloud(storage, {
    qa: {
      retrieve: async () => undefined,
      answer,
      decide: async () => ({ action: 'reuse', fact: 'min' }),
    },
    start: async (call) => {
      started++;
      key = call.key;
      return 'test-agent';
    },
    stop: async (id) => {
      stopped = id;
    },
  });
}
const post = async (path: string, body: object, cookie = '', token = '') =>
  route(
    new Request(origin + '/api/preview?route=' + path, {
      method: 'POST',
      headers: {
        Origin: origin,
        Cookie: cookie,
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify(body),
    }),
    instance(),
  );
async function login() {
  const result = await post('access', { code });
  assert.equal(result.status, 204);
  return result.headers.get('set-cookie')!.split(';')[0];
}
const a = await login(),
  b = await login();
const session = crypto.randomUUID(),
  page = '/en/api-reference/api-ref/conversational-ai/v2/join';
const chat = (question: string, cookie = a) =>
  post('chat', { session, page, question }, cookie);
const first = await chat(
  'What is the default idle_timeout in the Start Agent API?',
);
assert.equal(first.status, 200);
assert.match(await first.text(), /30 seconds/);
assert.equal((await chat('What about the minimum?', b)).status, 404);
assert.equal((await chat('What about the minimum?', '')).status, 401);
assert.match(await (await chat('What about the minimum?')).text(), /0 seconds/);
assert.equal((await db.read()).sessions[session].turns.length, 2);
const prep = () => post('voice/prepare', { session, page }, a);
const race = await Promise.all([prep(), prep()]);
assert.deepEqual(race.map((r) => r.status).sort(), [200, 409]);
const { id } = (await race.find((r) => r.ok)!.json()) as { id: string };
assert.equal((await post('voice/start', { id }, b)).status, 404);
assert.equal((await post('voice/start', { id }, a)).status, 200);
assert.equal((await post('voice/start', { id }, a)).status, 409);
assert.equal(started, 1);
const callback = (token = key) =>
  post(
    'callback',
    {
      stream: true,
      messages: [{ role: 'user', turn_id: 1, content: 'What is its default?' }],
    },
    '',
    token,
  );
assert.equal((await callback(crypto.randomUUID())).status, 401);
const voice = await callback();
assert.equal(voice.status, 200);
const text = await voice.text();
assert.match(text, /30 seconds/);
assert.match(text, /\[DONE\]/);
assert.equal((await callback()).status, 409);
assert.match(
  await (await post('voice/events', { id }, a)).text(),
  /30 seconds/,
);
assert.equal((await post('voice/events', { id }, b)).status, 404);
// Keep the previous SSE stream unread until the newer request has completed.
const utterance = (turn_id: number, content: string) =>
  post(
    'callback',
    { stream: true, messages: [{ role: 'user', turn_id, content }] },
    '',
    key,
  );
const old = await utterance(2, 'What is the minimum?');
assert.equal((await utterance(2, 'What is the minimum?')).status, 409);
const recent = await utterance(
  3,
  'What is the default idle_timeout in the Start Agent API?',
);
assert.match(await recent.text(), /30 seconds/);
await old.text();
assert.equal((await db.read()).sessions[session].turns.at(-1)?.turnId, 3);
const late = await utterance(4, 'What is the minimum?');
assert.equal((await post('voice/stop', { id }, a)).status, 200);
await late.text();
assert.equal((await db.read()).call, undefined);
assert.equal((await db.read()).sessions[session].turns.at(-1)?.turnId, 3);
assert.equal(stopped, 'test-agent');
assert.equal((await callback()).status, 401);
assert.match(
  await (await chat('Can I get the documentation link?')).text(),
  /properties.idle_timeout/,
);
const raw = await storage.read('');
assert.ok(raw);
for (const value of [key, session, 'idle_timeout', code])
  assert.ok(!raw.data.includes(value));
await db.update((s) => {
  s.sessions[session].expires = 1;
});
assert.equal((await db.read()).sessions[session], undefined);
const altered = await storage.read('');
altered!.data[30] ^= 1;
await assert.rejects(db.read());
console.log(
  'Cold starts, encrypted state, concurrent calls, agent revocation, handoff and expiry passed',
);
