import assert from 'node:assert/strict';
import { spokenQuestion } from './context.mts';
import { documentedFact } from './facts.mts';
import { createApp } from './server.mts';

const voiceKey = crypto.randomUUID();
const app = createApp({
  voiceKey,
  decide: async () => ({ action: 'correct', query: 'unknown' }),
  retrieve: async () => undefined,
  answer: async function* (_q, _history, source, _voice, _signal, plan) {
    if (source && plan?.confirmation) {
      yield documentedFact(_q, source, plan) ?? 'missing';
      return;
    }
    yield source?.title ?? 'missing';
  },
});
const session = crypto.randomUUID();
async function ask(question: string, voice = false) {
  const r = await app.request(
    voice ? '/api/convoai/chat/completions' : '/chat',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${voiceKey}`,
        'X-Docs-Voice-Session': session,
      },
      body: JSON.stringify(
        voice
          ? { stream: true, messages: [{ role: 'user', content: question }] }
          : { session, question, page: '/en/introduction' },
      ),
    },
  );
  const raw = await r.text();
  assert.equal(r.status, 200, raw);
  return voice
    ? raw
        .split('\n')
        .filter((l) => l.startsWith('data: {'))
        .map((l) => JSON.parse(l.slice(6)).choices[0].delta.content)
        .join('')
    : raw;
}
assert.match(await ask('Which users had poor quality?'), /agora-analytics/);
assert.match(await ask('Go back.'), /agora-analytics/);
await ask('I meant something else.');
assert.match(await ask('So back to the Angra analytics.', true), /Analytics/i);
assert.match(
  await ask(
    'Meet. Need to leave captions, not call quality. What should I use?',
    true,
  ),
  /speech.to.text/i,
);
assert.doesNotMatch(
  await ask("I'm me. I mean, I don't want to call quality.", true),
  /Analytics|Which API or platform/i,
);
assert.match(
  await ask(
    "I'm me. I mean, I don't want to call quality. What should I use? I mean, leave captions.",
    true,
  ),
  /speech.to.text/i,
);
assert.match(await ask('So back to the Angra analytics.', true), /Analytics/i);
assert.match(await ask('Send me the source link.'), /agora-analytics/);
await ask('I meant something else.');
for (let i = 0; i < 18; i++) await ask('Something else entirely.');
assert.match(
  await ask('Can we get back to what we were talking about?'),
  /agora-analytics/,
);
assert.match(await ask('Back to the previous topic.'), /speech-to-text/);
assert.match(await ask("Let's switch topics. What is Agora MCP?"), /agora-mcp/);
assert.match(await ask('Back to the previous topic.'), /speech-to-text/);
assert.equal(
  spokenQuestion('Please leave captions enabled.', []),
  'Please leave captions enabled.',
);

assert.match(
  await ask('How can I check the quality of my video calls?'),
  /call-search/,
);
assert.match(
  await ask('Where do I monitor voice call quality?'),
  /call-search/,
);
assert.match(
  await ask('How can I check the quality of my video course?', true),
  /video calls/i,
);
assert.match(await ask('Yes.', true), /Call Inspector/);
assert.match(
  await ask('Then check the quality of my video cards. Course.', true),
  /video calls/i,
);
assert.match(
  await ask(
    "I mean, I'm me. I check the quality of my video, c a l l s.",
    true,
  ),
  /Call Inspector/,
);
assert.match(await ask('Send me the documentation link.'), /call-search/);
assert.doesNotMatch(
  await ask('Which graphics card do I need for encoding video?'),
  /call-search/,
);
assert.doesNotMatch(
  await ask('I meant live captions, not call quality.'),
  /call-search/,
);
assert.match(await ask('Back to Agora Analytics.'), /call-search/);

console.log(
  'Topic recovery, voice call quality and callback corrections passed',
);
