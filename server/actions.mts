import type { Plan } from './agent.mts';
import { knowledge } from './knowledge.mts';
import type { Source } from './retrieval.mts';

// Preserve the product across follow-ups, but resolve the requested operation anew.
const actions = [
  ['stop', /\b(?:stop|terminate|shut down|end)\b|停止|终止|关闭|结束/i],
  ['query', /\bstatus\b|状态/i],
  ['update', /\b(?:update|modify)\b|更新|修改/i],
  ['list', /\blist\b|列表/i],
  ['history', /\bhistory\b|历史记录/i],
  ['start', /\bstart\b|启动/i],
] as const;
const agent = /\bagents?\b|智能体/i;
const platform =
  /\b(?:conversational ai platform|platform agent|agent session|platform session)\b/i;
const recording = /cloud recording|云端录制/i;
const transcription = /speech.to.text|transcription|实时转录/i;
const otherTask =
  /\b(?:sdk|python|javascript|typescript|java|android|ios|cli|automatic\w*|why|when|before|after|failed?|error|timeout|default|required|optional|parameters?|fields?|pricing|billing|ids?|compare|instead of|prevent|avoid|without|not|never|don't|doesn't)\b|自动|为什么|失败|不要|参数|\w_\w/i;
function scope(q: string, last?: Source) {
  const path = last?.url ?? '';
  if (recording.test(q) && transcription.test(q)) return;
  if (recording.test(q)) return 'cloud-recording-rest';
  if (transcription.test(q)) return 'speech-to-text-rest';
  if (platform.test(q)) return 'convoai-platform';
  if (agent.test(q) && /\bv2\b|version two/i.test(q)) return 'convoai-v2';
  const implicit = /\b(it|its|that|this|same|session)\b|它|这个/i.test(q);
  if (!agent.test(q) && !implicit) return;
  if (
    /\/conversational-ai\/(?!v2\/)|\/ai\/get-started\/start-stop-agent/.test(
      path,
    )
  )
    return 'convoai-platform';
  if (
    agent.test(q) ||
    /\/ai\/v2\/|\/conversational-ai\/v2\/|\/ai\/build\/start-stop-agent/.test(
      path,
    )
  )
    return 'convoai-v2';
  if (path.includes('/cloud-recording/')) return 'cloud-recording-rest';
  if (path.includes('/speech-to-text/')) return 'speech-to-text-rest';
}
export function actionPlan(q: string, last?: Source): Plan | undefined {
  if (
    otherTask.test(q) ||
    /\b(?:from|release notes|what if|v[013-9]\d*)\b|阻止|怎么让/i.test(q)
  )
    return;
  const matching = actions.filter(([, re]) => re.test(q));
  if (matching.length !== 1) return;
  const action = matching[0][0];
  const lane = scope(q, last);
  if (!lane) return;
  if (action === 'start' && lane !== 'convoai-v2') return;
  if (action === 'start' && !/endpoint|rest api|http|接口/i.test(q)) return;
  // Don't confuse stopping the agent with stopping a feature it uses.
  if (
    action === 'stop' &&
    !/(?:stop|terminate|end|shut down)\s+(?:(?:an?|the|this|that|my|our|same|running|active|v2|voice|conversational|ai|platform|version|two)\s+)*(?:agent|session|it|cloud recording|speech.to.text|transcription)\b|\b(?:agent|session)\s+stop\b|(?:停止|终止|关闭|结束).{0,12}(?:agent|智能体|它|云端录制|实时转录)/i.test(
      q,
    )
  )
    return;
  if (
    /\b(?:speaking|talking|listening|audio|video|screen|microphone|playback|messages|sending|responding|token|webhook)\b|说话|播放|麦克风/i.test(
      q,
    )
  )
    return;
  const key =
    lane === 'speech-to-text-rest' && action === 'stop' ? 'leave' : action;
  const candidates = knowledge.operations
    .filter(
      (e) =>
        e.lane === lane && e.id.split('-').includes(key) && e.source.endpoint,
    )
    .filter(
      (e) =>
        lane !== 'convoai-platform' ||
        e.id.includes(
          /session/i.test(q) ||
            action === 'stop' ||
            last?.url.includes('session')
            ? 'session'
            : 'agent',
        ),
    );
  if (candidates.length !== 1) return;
  const { source, id } = candidates[0];
  const endpoint = source.endpoint!;
  const params = Array.from(endpoint.matchAll(/\{(\w+)\}/g), (m) => m[1]);
  const label =
    lane === 'convoai-v2'
      ? 'Conversational AI v2'
      : lane === 'convoai-platform'
        ? 'Conversational AI Platform'
        : source.title;
  const brief = /just|only/i.test(q);
  const ids = params.map((x) =>
    x === 'appid' ? 'App ID' : x === 'agentId' ? 'agent ID' : x,
  );
  const lastId = ids.pop();
  const needed = ids.length ? ids.join(', ') + ' and ' + lastId : lastId;
  const description =
    lane === 'convoai-v2' && action === 'stop'
      ? 'To stop a running Conversational AI v2 agent, send '
      : label + ': use ';
  return {
    task: 'operation',
    action: 'search',
    query: id,
    source,
    link: /show .*link|send .*link|文档链接/i.test(q),
    verified: brief
      ? endpoint
      : description +
        endpoint +
        '.' +
        (needed ? ' Supply the ' + needed + ' in the request path.' : ''),
  };
}

export function weakOperation(plan: Plan, input: string, s: Source) {
  if (
    plan.link ||
    plan.resumed ||
    plan.second ||
    plan.action === 'rephrase' ||
    s.field ||
    s.endpoint
  )
    return false;
  const endpoint = /\b(?:endpoint|http method|request path)\b/i.test(input);
  if (!endpoint && !actions.some(([, re]) => re.test(input))) return false;
  if (!endpoint && /start.*stop|stop.*start|\bids?\b/i.test(input))
    return false;
  if (!endpoint && plan.task !== 'operation') return false;
  if (!endpoint && !/quick-?start|overview|introduction/i.test(s.url))
    return false;
  return (
    !/\b(?:GET|POST|PUT|PATCH|DELETE)\s+\//i.test(s.excerpt) &&
    (endpoint || !/(?:\w+\(|\bcall (?:the )?\w+ method\b)/i.test(s.excerpt))
  );
}
