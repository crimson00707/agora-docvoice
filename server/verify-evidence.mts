import assert from 'node:assert/strict';
import { planTurn } from './agent.mts';
import { answer } from './answer.mts';
import { guide } from './guides.mts';
import type { Turn } from './retrieval.mts';

const turns: Turn[] = [];
let fail = 0;
for (const [question, route, pattern] of [
  [
    'What should the client configure for voice agent audio? Keep it short.',
    /audio-setup/,
    /loadAudioSettings/,
  ],
  [
    'How is Agora Cloud Recording billed?',
    /recording\/reference\/pricing/,
    /minutes/i,
  ],
  [
    'Are simultaneous audio and video charged separately?',
    /pricing/,
    /only.*video/i,
  ],
  [
    'Before I start Cloud Recording, what is the first REST step?',
    /rest-quickstart/,
    /acquire/i,
  ],
  [
    'Which IDs do I need to keep to stop it?',
    /rest-quickstart/,
    /resourceid.*sid/i,
  ],
  [
    'Send a channel to an RTMP CDN using Media Push',
    /media-push/,
    /from Agora channels to CDNs/i,
  ],
  [
    'What does Cloud Transcoding do for subscribers?',
    /transcoding/,
    /compositing|mixing/i,
  ],
  [
    'Which SDK for my Linux server to connect to an RTC channel?',
    /rtc-server-sdk/,
    /Server Gateway/i,
  ],
  [
    'Which product can give me real-time captions?',
    /speech-to-text/,
    /speech.to.text/i,
  ],
] as const) {
  const signal = AbortSignal.timeout(15000);
  const plan = await planTurn(
    question,
    turns,
    signal,
    async () => ({ action: 'ask' }),
    '/en/introduction',
    'en',
  );
  const source = plan.source;
  if (!source || !route.test(source.url)) {
    console.log('Wrong source', question);
    fail++;
    continue;
  }
  let out = '';
  try {
    for await (const part of answer(
      question,
      turns,
      source,
      false,
      signal,
      plan,
    ))
      out += part;
  } catch {}
  turns.push({ source, query: plan.query, question, answer: out });
  if (!pattern.test(out)) {
    console.log('Missing evidence', question, out.slice(0, 90));
    fail++;
  }
}
assert.match(
  guide('Cloud recording pricing')?.excerpt ?? '',
  /only charges for the video minutes/i,
);
assert.equal(fail, 0);
console.log(
  'Billing exception, recording identifiers, media direction, selection and transcription passed.',
);
