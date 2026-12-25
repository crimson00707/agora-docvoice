import assert from 'node:assert/strict';
import { planTurn } from './agent.mts';
import { answer } from './answer.mts';
import { createApp } from './server.mts';

let failures = 0;
for (const [input, kind] of [
  ['What is RTM?', 'concept'],
  ['How do I set up RTC from scratch?', 'setup'],
  ['What type is this field?', 'parameter'],
  ['Which method do I call to stop recording?', 'operation'],
  ['Compare Chat and Signaling', 'choice'],
  ['Why am I getting an error?', 'troubleshoot'],
  ['How am I charged?', 'billing'],
  ['Which versions are supported?', 'compatibility'],
]) {
  const p = await planTurn(
    input,
    [],
    AbortSignal.timeout(5000),
    async () => ({ action: 'search', query: 'Agora' }),
    '/en',
    'en',
  );
  if (!('task' in p && p.task === kind)) {
    console.error('Missing strategy', kind);
    failures++;
  }
}
const app = createApp({
  answer,
  decide: async () => ({ action: 'search', query: 'MCP server' }),
  retrieve: async () => ({
    title: 'Session',
    url: 'https://docs.agora.io/en/api-reference/api-ref/conversational-ai/platform/start-ephemeral-session',
    excerpt: 'MCP server field for a session.',
  }),
});
const session = crypto.randomUUID();
const ask = async (question: string) => {
  const r = await app.request('/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session, question, page: '/en/introduction' }),
  });
  const a = (await r.text())
    .trim()
    .split('\n')
    .map((s) => JSON.parse(s));
  return { url: a[0].source?.url, text: a.map((p) => p.delta).join('') };
};
const intro = await ask('What does the Agora MCP server do?');
assert.match(intro.url, /introduction\/agora-mcp/);
assert.match(intro.text, /docs|documentation/i);
const shorter = await ask('Could you say that in plain English?');
assert.equal(shorter.url, intro.url);
assert.ok(shorter.text.length > 18 && shorter.text !== intro.text);
assert.equal(failures, 0);
console.log('Eight task types, MCP intent and simple follow-up passed');
