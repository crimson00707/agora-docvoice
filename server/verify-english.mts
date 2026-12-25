import assert from 'node:assert/strict';
import { answer as generate } from './answer.mts';
import { decide } from './decision.mts';
import { retrieve } from './retrieval.mts';
import { createApp } from './server.mts';

const voiceKey = crypto.randomUUID();
const app = createApp({ voiceKey, answer: generate, decide, retrieve });
const session = crypto.randomUUID();
const ask = async (question: string, agent = false) => {
  const r = await app.request('/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      session,
      question,
      locale: 'en',
      page: '/en/realtime-media/rtc',
    }),
  });
  const raw = await r.text();
  console.log(raw);
  assert.equal(r.status, 200);
  const parts = raw
    .trim()
    .split('\n')
    .map((line) => JSON.parse(line));
  assert.ok(parts.at(-1).done);
  assert.match(
    parts[0].source?.url,
    agent
      ? /\/ai\/v2\/get-started\/quickstart/
      : /^https:\/\/docs\.agora\.io\/(en\/)?realtime-media\/rtc\//,
  );
  const answer = parts.map((x) => x.delta).join('');
  assert.doesNotMatch(answer, /[一-龥]/);
  assert.match(
    answer,
    agent ? /agent|quickstart|starter/i : /token|authentication/i,
  );
  return parts[0].source.url;
};
const url = await ask('How does Web RTC Token authentication work?');
assert.equal(await ask('Can you send the source link?'), url);
console.log('English MCP, answer and citation passed');
const voice = await app.request('/api/convoai/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${voiceKey}`,
    'X-Docs-Voice-Session': session,
  },
  body: JSON.stringify({
    stream: true,
    messages: [
      { role: 'user', content: 'What happens when the token expires?' },
      { role: 'assistant', content: 'Renew the token.' },
      {
        role: 'user',
        content:
          "Let's change the topic. How can I build a conversational AI agent?",
      },
    ],
  }),
});
assert.equal(voice.status, 200);
const stream = await voice.text();
const spoken = stream
  .split('\n')
  .filter((x) => x.startsWith('data: {'))
  .map((x) => JSON.parse(x.slice(6)).choices[0].delta.content)
  .join('');
console.log('Voice switch:', spoken);
assert.match(spoken, /CLI|starter|agora init|clone/i);
assert.doesNotMatch(spoken, /renewToken|MCP server|not contain/i);
await ask('Send me the documentation link.', true);
console.log('English voice switch with old replay and new citation passed');
