import type { Plan } from './agent.mts';
import type { Turn } from './retrieval.mts';
import { guide } from './guides.mts';
import { routes } from './routes.mts';

// Prefer an exact subject guide over a generic product overview. Carry only
// the task into a correction, never the platform the user just rejected.
const platforms =
  /\b(android|ios|web|macos|windows|electron|flutter|react native|unity|unreal)\b/i;
export function focusedGuide(q: string, history: Turn[]): Plan | undefined {
  const previous = [...history].reverse().find((t) => t.source);
  const last = previous?.source;
  const path = last?.url.split('?')[0] ?? '';
  const plan = (
    query: string,
    task: Plan['task'] = 'concept',
    scope = q,
  ): Plan | undefined => {
    const source = guide(query, scope);
    return source
      ? { query, task, source, action: 'search', link: false }
      : undefined;
  };
  if (/\bcompare\b|difference between|instead of|\bvs\b/i.test(q)) return;
  const positive = q.split(/\b(?:not|rather than)\b/i)[0];
  const platform = positive
    .match(platforms)?.[1]
    ?.toLowerCase()
    .replace(' ', '-');
  const oldPlatform = last
    ? new URL(last.url).searchParams.get('platform')
    : null;
  if (
    /which platform|what platform/i.test(q) &&
    /previous chat|previous session/i.test(q) &&
    !history.length
  )
    return {
      query: '',
      link: false,
      message:
        'I don’t have the previous chat here. Which platform are you using?',
    };
  if (
    oldPlatform &&
    /which platform|what platform/i.test(q) &&
    /talking|just say|using|discuss/i.test(q) &&
    !platform
  )
    return {
      query: previous!.query,
      source: last,
      verified: 'We’re discussing ' + last!.title + '.',
      link: false,
      action: 'reuse',
    };
  const screen = /screen[ -]?shar|shar(?:e|ing).*screen/i;
  const correcting =
    last &&
    platform &&
    (/i meant|i mean|how about|what about|actually|instead|sorry|switch to/i.test(
      q,
    ) ||
      q.split(' ').length <= 4);
  if (
    correcting &&
    path.endsWith('/screen-sharing') &&
    !/auth|token|record|chat|pricing|mute|audio|quality|agent/i.test(q)
  )
    return plan('screen sharing', 'setup', platform);
  if (
    /call search|(?:find|investigate|look up|went wrong|diagnose).*\b(?:call|calls)\b.*(?:yesterday|analytics|channel name|call id)|historical call/i.test(
      q,
    ) ||
    (path.endsWith('/call-search') &&
      /channel name|call id|find that call/i.test(q))
  )
    return plan('Call Inspector', 'troubleshoot');
  if (
    path.endsWith('/echo') &&
    /speaker|same room|laptops|headset|thing to try|first step/i.test(q)
  )
    return plan('audio echo', 'troubleshoot');
  if (path.endsWith('/quickstart') && /first (?:thing|step)/i.test(q))
    return {
      ...plan('voice agent quickstart', 'setup')!,
      verified: 'First, sign in with the Agora CLI.',
    };
  if (/recordings?.*(?:my|our) own (?:infrastructure|servers?)/i.test(q))
    return plan('on-premise recording', 'setup');
  if (
    /(?:voice agent|conversational ai).*release notes|release notes.*(?:voice agent|conversational ai)/i.test(
      q,
    )
  )
    return plan('voice agent release notes');
  if (/python.*(?:agent|server sdk)|agent.*python/i.test(q))
    return plan('python sdk agent', 'setup');
  if (
    /(?:runtime event|event notification|webhook).*agent|agent.*(?:runtime event|webhook)/i.test(
      q,
    )
  )
    return plan('agent webhook', 'setup');
  if (
    path.includes('/cloud-recording/') &&
    /cost|price|pricing|billed|charges/i.test(q)
  )
    return plan('cloud recording pricing', 'billing');
  if (
    /speech recognition/i.test(q) &&
    /decides?|response|language model/i.test(q)
  )
    return plan('custom llm');
  if (
    /office network|corporate network/i.test(q) &&
    /fail|work|connect/i.test(q)
  )
    return plan('firewall', 'troubleshoot');
  const match = routes.find(([re]) => re.test(q));
  if (
    !match ||
    !/(members-roles|web_screen_share_issues|screen-sharing|pre-call-tests|geofencing|volume-control-and-mute|migration-guide|\/echo|custom-llm|asr-keywords)$/.test(
      match[1],
    )
  )
    return;
  const scoped =
    match[1].includes('/rtc/build/') && !match[1].endsWith('/geofencing');
  const target =
    platform ?? (path.endsWith(match[1]) ? oldPlatform : undefined);
  if (scoped && !target)
    return {
      query: '',
      link: false,
      message:
        'Which SDK are you using for ' +
        (screen.test(q) ? 'screen sharing' : 'this feature') +
        ' — Web, Android, iOS, or another platform?',
    };
  return plan(q, 'setup', target ? target + ' ' + q : q);
}
