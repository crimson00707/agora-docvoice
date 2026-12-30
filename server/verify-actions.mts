import assert from 'node:assert/strict';
import { planTurn, type Plan } from './agent.mts';
import { answer } from './answer.mts';
import { actionPlan } from './actions.mts';
import { execute } from './execution.mts';
import { guide } from './guides.mts';
import type { Turn } from './retrieval.mts';

const signal = new AbortController().signal;
const history: Turn[] = [];
const page = '/en/api-reference/api-ref/conversational-ai/v2/join';
async function step(question: string, url: RegExp, voice = false) {
  const p = await planTurn(
    question,
    history,
    signal,
    async () => ({ action: 'reuse' }),
    page,
    'en',
    voice,
  );
  assert.match(p.source?.url ?? '', url, question);
  history.push({
    question,
    query: p.query,
    source: p.source,
    answer: p.verified ?? '',
  });
  return p;
}
await step('How do I build a voice agent?', /quickstart$/);
await step('What is the first step?', /quickstart$/);
const stop = await step('怎么停止一个agent?', /v2\/leave$/);
assert.match(stop.verified ?? '', /POST .*agents\/\{agentId\}\/leave/);
await step('How do I stop it?', /v2\/leave$/, true);
await step('How can I check its status?', /v2\/query$/);
await step('Can you show me the source?', /v2\/query$/);
await step('How do I stop cloud recording?', /cloud-recording\/stop$/);
await step('How do I stop speech to text?', /speech-to-text\/leave$/);
await step(
  'How do I stop a Conversational AI Platform session?',
  /stop-session$/,
);
await step('How do I stop a v2 voice agent?', /v2\/leave$/);
history.length = 0;
await step('How do I stop an agent?', /v2\/leave$/);
await step('How do I build a voice agent?', /quickstart$/);
const stale = guide('voice agent quickstart')!;
const plan: Plan = {
  task: 'operation',
  source: stale,
  query: 'Voice agent quickstart',
  link: false,
  action: 'reuse',
};
const result = await execute(
  plan,
  'Which endpoint shuts down the running instance?',
  history,
  signal,
  async () => stale,
  async () => ({ action: 'search', query: 'stop voice agent' }),
);
assert.match(result.source?.url ?? '', /v2\/leave$/);
const miss = await execute(
  {
    ...plan,
    source: stale,
    verified: undefined,
    query: 'Voice agent quickstart',
  },
  'Which endpoint archives the instance?',
  history,
  signal,
  async () => stale,
  async () => ({ action: 'search', query: 'voice agent archive endpoint' }),
);
assert.equal(miss.source, undefined);
console.log(
  'Operation change, guide continuity and insufficient evidence retry passed',
);

for (const input of [
  'What if I leave it out?',
  'How do I stop the agent from talking?',
  'How do I stop an agent using the Python SDK?',
  'Why does my agent stop automatically?',
]) {
  assert.equal(actionPlan(input, stale), undefined, input);
}
let speech = '';
for await (const part of answer(
  'How do I stop it?',
  history,
  stop.source,
  true,
  signal,
  stop,
))
  speech += part;
assert.match(speech, /POST.*leave endpoint/);
assert.doesNotMatch(speech, /\{appid/);
