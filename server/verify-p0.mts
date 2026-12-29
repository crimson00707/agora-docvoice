import assert from 'node:assert/strict';
import { planTurn } from './agent.mts';
import { answer } from './answer.mts';
import { resumeTopic, spokenQuestion } from './context.mts';
import type { Turn } from './retrieval.mts';
let history: Turn[] = [];
async function turn(q: string, expect: RegExp, url = false) {
  const signal = new AbortController().signal;
  const input = spokenQuestion(q, history);
  const p = await planTurn(
    input,
    history,
    signal,
    undefined,
    '/en/api-reference/api-ref/conversational-ai/v2/join',
    'en',
    true,
  );
  assert.ok(p.source, q);
  let result = '';
  if (url) result = p.source.url;
  else if (p.link) result = 'citation ' + p.source.url;
  else
    for await (const s of answer(input, history, p.source, true, signal, p))
      result += s;
  assert.match(result, expect, q + ' => ' + result);
  history.push({
    question: q,
    answer: result,
    source: p.source,
    query: p.query,
  });
}
await turn(
  'What are the defaults of page_no and page_size in the RTC channel list?',
  /page_no: 0.*page_size: 100/,
);
await turn('Does the first page start at one?', /number 0/);
await turn(
  'Can I set page size to five hundred one? What is the largest value?',
  /No.*500/,
);
await turn('For Create Agent is agent_name required?', /Required.*agent_name/);
await turn('Are instructions required too?', /Optional.*instructions/);
await turn(
  'For the v2 Start Agent API is the field called name or agent_name?',
  /Use name/,
);
await turn(
  'Is properties channel required there?',
  /Required.*properties.channel/,
);
await turn(
  'Can you show me the exact field in the docs?',
  /citation.*#properties.channel/,
);
await turn(
  'What is the default idle timeout for Start Agent API version two?',
  /^If.*30 seconds/,
);
await turn(
  'Which fields are required to send a peer message?',
  /destination, payload/,
);
await turn('Is offline messaging enabled by default?', /disabled/);
await turn('For speech to text REST join how many languages?', /four/);
await turn('Can I use five at once?', /four/);
await turn(
  'Which fields inside settings are required when creating a media gateway streaming key?',
  /settings.channel.*settings.uid.*settings.expiresAfter/,
);
await turn(
  'How do I acquire a builder token for Cloud Transcoding?',
  /builderTokens/,
);
await turn(
  'Which top level request body fields are required when acquiring the resource?',
  /cname, uid, clientRequest/,
);
await turn('What does client request seen default to?', /default is 0/);
await turn(
  'How do I share my screen on Android?',
  /screen-sharing\?platform=android/,
  true,
);
assert.match(history.at(-1)!.source!.excerpt, /startScreenCapture/);
await turn(
  'Sorry. I meant the web browser. Not Android.',
  /platform=web/,
  true,
);
assert.doesNotMatch(
  history.at(-1)!.source!.excerpt,
  /startScreenCapture|ReplayKit/,
);
await turn('Which platform are we talking about now?', /web/i);
await turn('How do I share my screen on iOS?', /platform=ios/, true);
assert.match(history.at(-1)!.source!.excerpt, /ReplayKit/);
await turn('How do I use Agora Analytics Call Search?', /call-search/, true);
history.push({
  question: 'That other setting?',
  answer: 'Which?',
  query: '',
  unresolved: true,
});
assert.match(
  resumeTopic(
    'Never mind that. Go back to the last topic we were discussing.',
    history,
  )?.turn?.source?.url ?? '',
  /call-search/,
);
await turn('How can I find that call by channel name?', /call-search/, true);
console.log(
  'P0 field selection, required flags, topic recovery and platform isolation passed',
);
