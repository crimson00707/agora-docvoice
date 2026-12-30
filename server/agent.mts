import { actionPlan } from './actions.mts';
import type { Decide, Decision } from './decision.mts';
import { simpler, type Task, taskOf } from './guidance.mts';
import { guide } from './guides.mts';
import type { Source, Turn } from './retrieval.mts';
import { schemaPlan } from './schema.mts';
import { operationPlan } from './operation.mts';
import { focusedGuide } from './focused.mts';
export type Plan = {
  verified?: string;
  query: string;
  task?: Task;
  link: boolean;
  locate?: boolean;
  product?: string;
  source?: Source;
  resumed?: boolean;
  confirmation?: string;
  action?: Decision['action'];
  fact?: Decision['fact'];
  alternatives?: string[];
  second?: string;
  locale?: 'en';
  exclude?: string;
  message?: string;
  related?: Source[];
};

export async function planTurn(
  input: string,
  history: Turn[],
  signal: AbortSignal,
  decide?: Decide,
  page?: string,
  locale?: Plan['locale'],
  voice = false,
): Promise<Plan> {
  const prev = history.at(-1);
  const task = taskOf(input);
  const base: Plan = { locale, task, query: '', link: false };
  const last =
    prev?.source ??
    (prev?.unresolved
      ? [...history].reverse().find((t) => t.source)?.source
      : undefined);
  const reuse = (action: Decision['action']): Plan => ({
    ...base,
    source: last,
    query: prev?.query ?? '',
    related: prev?.related,
    alternatives: prev?.alternatives,
    link: action === 'cite',
    action,
  });
  if (
    last &&
    /^(?:(?:can|could) you |please )?(?:can i (?:get|have)|could i (?:get|have)|(?:send|share|show|give)(?: me)?) (?:the |a )?(?:source|documentation|docs|link)(?: link)?[?.!]*$/i.test(
      input,
    )
  )
    return reuse('cite');
  if (
    last &&
    simpler.test(input) &&
    input.length < 75 &&
    !/how |what |which |why /i.test(input)
  )
    return reuse('rephrase');
  if (
    /make up (?:a |the )?(?:price|answer)|capital of |weather (?:in|today)/i.test(
      input,
    )
  )
    return {
      ...base,
      message: 'I can only answer questions supported by Agora documentation.',
    };
  // Use the final self-correction when ASR resends earlier fragments.
  const fragments = input.split(/\bi mean(?:t)?\b[, ]*/i);
  const positive = fragments.at(-1)?.trim() || input;
  if (
    /^(?:i )?(?:don['’]t want|do not want|didn['’]t mean|not)\b/i.test(
      positive,
    ) &&
    !/\b(?:instead|but|rather|i need|i want|i meant|use .+ for)\b|,\s*\w/i.test(
      positive,
    )
  )
    return {
      ...base,
      action: 'ask',
      message: 'What would you like to do instead?',
    };
  if (fragments.length > 2) input = positive;
  // Resolve a positive product choice before matching a negated alternative.
  const requested = positive.split(/,?\s+not\s+(?:the )?/i)[0];
  if (
    (requested !== positive || fragments.length > 1) &&
    (requested.length < 55 || /what should i use|which product/i.test(input)) &&
    !/\b(?:compare|pricing|cost|api|sdk|configure|enable|disable|android|web|ios|flutter|field|parameter)\b/i.test(
      requested,
    )
  ) {
    const source = guide(requested);
    if (source)
      return {
        ...base,
        query: source.title,
        task: 'choice',
        action: 'search',
        source,
      };
  }
  // Disambiguate ASR near-misses only in a quality-monitoring request.
  // Explicitly spelled corrections and confirmed requests bypass stale planner history.
  const pending = prev?.confirmation;
  if (
    voice &&
    input.length < 50 &&
    /^(?:i mean[, .]*|um[, .]*|uh[, .]*|i['’]m me[. ]*)+$/i.test(input)
  )
    return {
      ...base,
      action: 'ask',
      confirmation: pending,
      message: pending
        ? 'Go ahead. Did you mean video calls?'
        : 'Go ahead, I’m listening.',
    };
  if (pending && /^(?:no|nope|not really)[.!?]*$/i.test(input))
    return {
      ...base,
      action: 'ask',
      message: 'What are you trying to check instead?',
    };
  const confirmed =
    pending &&
    /^(?:yes|yeah|yep|correct|right|that['’]s right|calls|video calls)(?:[, ]+(?:please|exactly|video calls|that['’]s right))?[.!?]*$/i.test(
      input,
    );
  const monitoring =
    /\b(?:check|monitor|track|inspect|see|review|look up|measure|analy[sz]e|find|assess)\b/i.test(
      input,
    ) &&
    /\b(?:quality|performance|freez\w*|packet loss|latency)\b/i.test(input) &&
    !/\b(?:api|sdk|pricing|cost|compare|not (?:the )?(?:video )?call|gpu|graphics|hardware|recording|encoding)\b/i.test(
      input,
    );
  const ambiguous =
    voice &&
    monitoring &&
    /\bvideo (?:cards?|courses?|cause)\b/i.test(input) &&
    !/\bcalls?\b/i.test(input);
  const qualityCheck = monitoring && /\bcalls?\b/i.test(input);
  if (confirmed || ambiguous || qualityCheck) {
    const source = guide('Call Inspector', input);
    if (source)
      return {
        ...base,
        action: 'search',
        task: 'troubleshoot',
        query: 'Agora Analytics Call Inspector',
        source,
        confirmation: ambiguous ? 'Call Inspector' : undefined,
      };
  }
  if (
    last?.field &&
    /(?:show|send|link|point|locate|where).*?(?:exact|that|this|same|the) (?:parameter|field)\b/i.test(
      input,
    ) &&
    !/\w[_.]\w/.test(input)
  )
    return reuse('cite');
  if (
    last &&
    /^(?:what about |and )?(?:that|the) other (?:setting|option|parameter)\b/i.test(
      input,
    ) &&
    !prev?.alternatives?.length
  )
    return {
      ...base,
      message: 'Which setting in ' + last.title + ' do you mean?',
    };
  const direct = actionPlan(positive, last);
  if (direct) return { ...base, ...direct };
  const focused = focusedGuide(input, history);
  if (focused) return { ...base, ...focused };
  const operation = operationPlan(input, last);
  if (operation)
    return {
      ...base,
      ...operation,
      task: operation.source?.field ? 'parameter' : 'operation',
    };
  const precise = schemaPlan(input, last, page);
  if (precise)
    return {
      ...base,
      ...precise,
      task: precise.source?.field ? 'parameter' : 'operation',
    };
  if (
    !last &&
    /^(?:what['’]s|what is|and|how about) (?:its|the|that) (?:default|minimum|maximum)/i.test(
      input,
    )
  )
    return { ...base, message: 'Which product, API and field should I check?' };
  const shortGuide =
    /\b(build|create|set up|setting up|make|get started with)\b/i.test(input) &&
    /\b(?:conversational ai|voice) agent\b/i.test(input) &&
    !/\b(api|restful|mcp|parameters?|error|billing|cost|authentication|token|device|android|ios|web|flutter|python|go|typescript|compare|platform|code)\b/i.test(
      input,
    );
  if (shortGuide)
    return {
      ...base,
      query: 'Voice agent quickstart',
      source: guide('voice agent quickstart'),
      action: 'search',
      task: 'setup',
    };
  const correction =
    input
      .split(
        /\b(?:i meant|rather than that|instead i need|actually i need|sorry,? i mean)\s+/i,
      )
      .at(-1)
      ?.split(/,\s+not (?:a |the )?/i)[0] || input;
  const corrected = correction !== input;
  const platform = correction.match(
    /\b(android|ios|web|flutter|electron|macos)\b/i,
  )?.[1];
  const renewal = /token.*(?:expir|renew)|renew.*token/i.test(input);
  if (
    (renewal && /rtc|channel/i.test(input)) ||
    (platform && last?.url.includes('authentication-workflow') && corrected)
  ) {
    const query = `${platform ?? ''} RTC token renewal`;
    const source = guide(query, query);
    if (source)
      return { ...base, query, source, action: 'search', task: 'troubleshoot' };
  }
  if (
    last?.url.endsWith('/cloud-recording/rest-quickstart') &&
    /\b(ids?|identifiers)\b/i.test(input) &&
    /stop|keep|save/i.test(input)
  )
    return reuse('reuse');
  if (
    last?.url.endsWith('/cloud-recording/reference/pricing') &&
    /audio.*video|video.*audio|simultaneous|both separately/i.test(input) &&
    !/other product|new topic|different question/i.test(input)
  )
    return reuse('reuse');
  const d = await decide?.(corrected ? correction : input, history, signal, {
    locale,
    page,
  }).catch(() => undefined);
  signal.throwIfAborted();
  const decision = d?.action;
  if (
    d?.query &&
    (decision === 'search' || decision === 'correct') &&
    (d.task === 'operation' || task === 'operation') &&
    !/sdk|python|javascript|typescript|\w_\w/i.test(input)
  ) {
    const resolved = actionPlan(d.query, last);
    if (resolved) return { ...base, ...resolved };
  }
  if (d?.task && task === 'concept') base.task = d.task;
  const fallbacks = d?.alternatives?.filter((x) => x !== d.query);
  const pair = last && prev?.related?.[0];
  if (pair && /those two|the two|between them|compare them/i.test(input))
    return { ...reuse('compare'), task: 'choice' };
  if (
    last &&
    /^(?:what|how) about (?:the )?(?:backup|other option|alternative)/i.test(
      input,
    ) &&
    prev?.alternatives?.length
  ) {
    const query = prev.alternatives[0];
    return { ...base, query, source: guide(query), action: 'search' };
  }
  const comparison = input.match(
    /\b(?:(?:that|it|this) (?:different from|differ from|compare (?:with|to))|compare (?:that|it|this) (?:with|to))\s+(.+)/i,
  );
  if (last && comparison) {
    const second = comparison[1].replace(/[?!.,]+$/, '');
    const other = guide(second);
    return {
      ...base,
      action: 'compare',
      task: 'choice',
      query: prev?.query || last.title,
      source: last,
      second,
      related: other ? [other] : undefined,
    };
  }
  if (decision === 'outside' && !guide(correction, input))
    return { ...base, message: 'I can only help with Agora documentation.' };
  if (
    last &&
    !corrected &&
    decision === 'cite' &&
    !/for (?:the )?\w/i.test(input)
  )
    return reuse('cite');

  const conditional =
    /otherwise|backup|if (?:that|not|it|there)|but if|would do/i.test(input);
  const first = conditional
    ? input.split(/otherwise|but if|if (?:that|not|it|there)/i)[0]
    : correction;
  const local = guide(first, input);
  if (
    last &&
    !corrected &&
    decision === 'rephrase' &&
    (!local || local.url === last.url)
  )
    return reuse('rephrase');
  const broad =
    /\/(?:realtime-media\/[^/]+(?:\/product-overview)?|ai\/studio)$/.test(
      local?.url ?? '',
    );
  const suitable =
    local &&
    (!broad ||
      ['choice', 'concept', 'compatibility'].includes(task) ||
      /cloud transcoding|video feeds|agent studio|without writing|linux server|caption|subtitles|freez|poor quality|opposite|into an agora channel|rtmp|physical|draw|own (?:linux )?server|private conversations/i.test(
        input,
      ));
  const prefer = suitable ? local : undefined;
  const primary = prefer ?? (d?.query ? guide(d.query, input) : undefined);
  if (conditional && primary) {
    const other = guide(input.slice(first.length), input);
    const backup =
      other && other.url !== primary.url
        ? other
        : fallbacks
            ?.map((x) => guide(x))
            .find((x) => x && x.url !== primary.url);
    return {
      ...base,
      task: 'choice',
      action: 'search',
      source: primary,
      query: primary.title,
      related: backup ? [backup] : undefined,
      alternatives: backup
        ? [backup.title.replace(/ overview$/i, '')]
        : fallbacks,
    };
  }
  if (decision === 'compare' && d?.query && d.other) {
    const left =
      guide(d.query, input) ??
      (/different from|compare (?:that|it)/i.test(input) ? last : undefined);
    const right = guide(d.other, input);
    return {
      ...base,
      task: 'choice',
      query: d.query,
      action: 'compare',
      source: left,
      second: d.other,
      related: right ? [right] : undefined,
    };
  }
  if (prefer && (!last || prefer.url !== last.url || !corrected))
    return { ...base, action: 'search', source: prefer, query: prefer.title };
  if (
    last &&
    !corrected &&
    (decision === 'reuse' ||
      /^(?:what (?:ids|inputs)|if i record|which inputs|how (?:can|do) i verify|what do i need before|what limits|what is the billing unit)/i.test(
        input,
      ))
  )
    return { ...reuse('reuse'), fact: d?.fact ?? undefined };
  if (!d || decision === 'ask')
    return {
      ...base,
      action: 'ask',
      message:
        d?.clarification ||
        (!d
          ? 'The model could not plan the request. Check its connection or try again.'
          : 'Which Agora product or API do you mean?'),
    };
  const query = d.query || '';
  if (!query)
    return {
      ...base,
      message: 'Which Agora product or API would you like to check?',
    };
  if (/\w_\w/.test(query)) {
    const identified = schemaPlan(query, last, page);
    if (identified?.source?.field)
      return {
        ...base,
        ...identified,
        task: 'parameter',
        fact: d.fact ?? undefined,
      };
  }
  const excluded = corrected || decision === 'correct' ? last?.url : undefined;
  const useGuide =
    primary &&
    primary.url !== excluded &&
    (!/\/realtime-media\/[^/]+$/.test(primary.url) ||
      task === 'concept' ||
      task === 'choice');
  return {
    ...base,
    query,
    action: decision,
    alternatives: fallbacks,
    exclude: excluded,
    source: useGuide ? primary : undefined,
  };
}
