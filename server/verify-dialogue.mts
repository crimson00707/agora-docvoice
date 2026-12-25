import assert from 'node:assert/strict';
import { planTurn } from './agent.mts';
import { answer } from './answer.mts';
import { newTopic, spokenQuestion } from './context.mts';
import type { Decision } from './decision.mts';
import { supportedSentence } from './evidence.mts';
import { createApp } from './server.mts';

let failed = 0;
async function check(name: string, run: () => unknown) {
  try {
    await run();
    console.log('PASS', name);
  } catch (e) {
    failed++;
    console.log('FAIL', name, String(e).slice(0, 230));
  }
}
const app = createApp({
  answer,
  retrieve: async () => undefined,
  decide: async () => ({ action: 'search', query: 'Voice agent API' }),
});
const chat = () => {
  const session = crypto.randomUUID();
  return async (question: string) => {
    const res = await app.request('/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question,
        session,
        page: '/en/introduction',
        locale: 'en',
      }),
    });
    const parts = (await res.text())
      .trim()
      .split('\n')
      .map((s) => JSON.parse(s));
    assert.equal(res.status, 200);
    return {
      text: parts.map((p) => p.delta).join(''),
      url: parts[0].source?.url,
      choices: parts.at(-1).suggestions as string[],
    };
  };
};
await check('field schema, not example values', async () => {
  const ask = chat();
  const first = await ask(
    'For the v2 start agent REST API, what happens if I omit properties.idle_timeout?',
  );
  assert.match(first.text, /30 seconds/i);
  assert.match(first.url, /v2\/join#properties.idle_timeout$/);
  assert.ok(first.choices.some((x) => /minimum|range|maximum/i.test(x)));
  assert.match(
    (await ask('So it defaults to thirty seconds, right?')).text,
    /^yes/i,
  );
  assert.match(
    (await ask('And the lowest allowed value?')).text,
    /^0 seconds\.?$/i,
  );
  assert.match(
    (await ask('How about the upper limit in hours?')).text,
    /^72 hours/i,
  );
  assert.match(
    (await ask('If I set it to zero, is that like omitting it?')).text,
    /not|no\b|disables/i,
  );
  assert.match((await ask('Can it run forever then?')).text, /72 hours/i);
});
await check('another field and unknown identifier', async () => {
  const ask = chat();
  assert.match(
    (
      await ask(
        'What is the default for enable_string_uid in the Start Agent API?',
      )
    ).text,
    /false/i,
  );
  assert.doesNotMatch(
    (await ask('Does it accept a made_up_option field?')).text,
    /false|^yes/i,
  );
});
await check('operation identity survives a follow-up', async () => {
  const ask = chat();
  assert.match(
    (await ask('Which HTTP method and path start a v2 Voice Agent?')).text,
    /POST .*\/join/,
  );
  assert.match(
    (await ask('How do I stop that same agent? Just the HTTP method and path.'))
      .text,
    /POST .*agents\/\{agentId\}\/leave/,
  );
});
const decide = (d: Decision) => async () => d;
const plan = (s: string, d: Decision) =>
  planTurn(
    s,
    [],
    new AbortController().signal,
    decide(d),
    '/en/introduction',
    'en',
  );
await check(
  'resolve comparison pronouns even when the model repeats the same subject',
  async () => {
    const initial = await plan('What does Agora MCP do?', {
      action: 'search',
      query: 'Agora MCP',
    });
    const p = await planTurn(
      'How is that different from Agora Skills?',
      [
        {
          question: 'Agora MCP',
          query: initial.query,
          source: initial.source,
          answer: 'Search docs',
        },
      ],
      AbortSignal.timeout(3000),
      decide({
        action: 'compare',
        query: 'Agora Skills',
        other: 'Agora Skills',
      }),
    );
    assert.ok(p.source?.url.endsWith('/agora-mcp'));
    assert.ok(p.related?.[0].url.endsWith('/agora-skills'));
  },
);
await check(
  'a new guide takes priority over a stale rephrase decision',
  async () => {
    const initial = await plan('What does Agora MCP do?', {
      action: 'search',
      query: 'Agora MCP',
    });
    const p = await planTurn(
      'Walk me through the recommended audio setup for an Agora voice agent, including server and client settings.',
      [
        {
          question: 'Agora MCP',
          query: initial.query,
          source: initial.source,
          answer: 'Search docs',
        },
      ],
      AbortSignal.timeout(3000),
      decide({ action: 'rephrase' }),
    );
    assert.ok(p.source?.url.endsWith('/audio-setup'));
  },
);
await check('separate first choice from fallback', async () => {
  const p = await plan('I prefer a classroom, otherwise a whiteboard.', {
    action: 'search',
    query: 'Flexible Classroom',
    alternatives: ['Interactive Whiteboard'],
  });
  assert.deepEqual(p.alternatives, ['Interactive Whiteboard']);
});
await check('ASR normalization preserves developer terms', () => {
  assert.match(spokenQuestion('the R T C toucan expires', []), /RTC token/i);
  assert.match(spokenQuestion('the idle time out field', []), /idle_timeout/i);
  assert.equal(spokenQuestion('a toucan', []), 'a toucan');
});
await check('late topic command', () =>
  assert.equal(
    newTopic(
      'One last thing, this is a different product. I need live subtitles.',
    ),
    'I need live subtitles.',
  ),
);
await check('reject a bare acknowledgment as a simplification', () =>
  assert.equal(
    supportedSentence('Sure!', 'Use a server to create an agent.'),
    false,
  ),
);
await check('unrelated request is bounded', async () =>
  assert.match(
    (await plan('How tall is Mount Everest?', { action: 'outside' })).message ??
      '',
    /Agora/,
  ),
);

await check('credential handling uses the console guide', async () => {
  const p = await plan('Is my App Certificate safe to use in the browser?', {
    action: 'ask',
  });
  assert.match(p.source?.excerpt ?? '', /server-side secret/);
});
await check(
  'renewal stays on the requested SDK and changes platforms',
  async () => {
    const p = await plan('My Web RTC token is about to expire.', {
      action: 'search',
      query: 'RTC token renewal',
    });
    assert.match(p.source?.excerpt ?? '', /token-privilege-will-expire/);
    assert.doesNotMatch(p.source?.excerpt ?? '', /onTokenPrivilegeWillExpire/);
    const changed = await planTurn(
      'Sorry, I meant Android.',
      [
        {
          query: p.query,
          question: 'Web token renewal',
          answer: 'Renew it.',
          source: p.source,
        },
      ],
      AbortSignal.timeout(2500),
      decide({ action: 'correct', query: 'Android' }),
    );
    assert.match(changed.source?.excerpt ?? '', /onTokenPrivilegeWillExpire/);
    assert.doesNotMatch(
      changed.source?.excerpt ?? '',
      /token-privilege-will-expire/,
    );
  },
);
await check('narrow references and version isolation', async () => {
  const p = await plan(
    'Where is the reference for the Voice Agent v2 idle_timeout field?',
    { action: 'cite' },
  );
  assert.equal(p.link, true);
  const other = await plan(
    'Does the Conversational AI Platform support idle_timeout?',
    { action: 'search', query: 'idle_timeout' },
  );
  assert.ok(!other.source && other.message);
});
await check('a negative input cannot become positive', async () => {
  const ask = chat();
  await ask(
    'What is the default of idle_timeout in the v2 Start Agent REST API?',
  );
  assert.match(
    (await ask('Can I set it to -1 seconds?')).text,
    /outside|invalid|no,/i,
  );
});
await check('preserve decimal units and avoid guessing a default', async () => {
  const ask = chat();
  await ask('Start agent idle_timeout default?');
  assert.match(
    (await ask('Can I set it to 72.5 hours?')).text,
    /outside|invalid|no,/i,
  );
  assert.match((await ask('What if I leave it out?')).text, /30 seconds/i);
});
await check('speak field names with spaces', () => {
  assert.match(
    spokenQuestion('Is enable string U I D required for my voice agent?', []),
    /enable_string_uid/i,
  );
});
await check('no code or mixed language leaks into spoken replies', () => {
  assert.equal(supportedSentence('Check 包括 this.', 'Check this.'), false);
  assert.equal(supportedSentence('{"field":true}', 'field'), false);
});

await check('routing can override vocabulary on a paraphrase', async () => {
  const p = await plan('My bill went up after migrating.', {
    action: 'search',
    query: 'Cloud Recording pricing',
    task: 'billing',
  } as Decision);
  assert.equal(p.task, 'billing');
});
await check('changing products does not inherit the old field', async () => {
  const initial = await plan('Default of idle_timeout in Start Agent?', {
    action: 'ask',
  });
  const changed = await planTurn(
    'Does Cloud Recording have a maximum duration?',
    [
      {
        query: initial.query,
        question: 'idle_timeout',
        source: initial.source,
        answer: '30 seconds',
      },
    ],
    AbortSignal.timeout(3000),
    decide({ action: 'search', query: 'Cloud Recording maximum duration' }),
  );
  assert.notEqual(changed.source?.url, initial.source?.url);
});
await check('multiword API topics can use a spoken field name', async () => {
  const f = await plan('Voice Agent start API, idle timeout default?', {
    action: 'search',
    query: 'idle_timeout',
  });
  assert.ok(f.source?.field?.path.endsWith('idle_timeout'));
});
await check('a bad confirmation must be corrected', async () => {
  const ask = chat();
  await ask('What is the Start Agent idle_timeout default?');
  assert.match(
    (await ask('So it defaults to 30 minutes, right?')).text,
    /^no.*30 seconds/i,
  );
});
await check('declared field type can resolve without punctuation', async () => {
  const ask = chat();
  await ask('Voice Agent start API idle_timeout default?');
  assert.match((await ask('What type is the channel field?')).text, /string/i);
});
assert.equal(failed, 0);
