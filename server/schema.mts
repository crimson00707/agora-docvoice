import type { Plan } from './agent.mts';
import type { Source } from './retrieval.mts';
import { knowledge } from './knowledge.mts';
type Schema = {
  type?: string;
  description?: string;
  minimum?: number;
  maximum?: number;
  default?: unknown;
  enum?: unknown[];
  required?: string[];
  properties?: Record<string, Schema>;
  items?: Schema;
  allOf?: Schema[];
  $ref?: string;
};
export type Field = Pick<
  Schema,
  'type' | 'minimum' | 'maximum' | 'default' | 'description' | 'enum'
> & { path: string; required: boolean };
export type Entry = {
  id: string;
  lane: string;
  source: Source;
  fields: Field[];
};
function entries() {
  return knowledge.operations;
}
const exact = /\b[a-z]\w*(?:_\w+|\.\w+)+\b/gi;
const fieldFollow =
  /\b(default|omit|leave|minimum|maximum|lowest|highest|least|most|upper|lower|limit|range|allowed|zero|forever|timer|type|required|mandatory|optional|field|parameter|integer|seconds?|minutes?|hours?|set it|does it|what if)\b/i;
const methodQuestion =
  /\b(http|endpoint|request path|method and path|rest api|verb)\b/i;
export function schemaPlan(
  input: string,
  prev?: Source,
  page?: string,
): Plan | undefined {
  if (/agent|parameter|field|api|default|omit/i.test(input) || prev?.field)
    input = spokenFields(input);
  const ids = (input.match(exact) ?? []).filter((x) => !/^v\d+\./i.test(x));
  const follow = !!prev?.endpoint;
  if (!ids.length && (follow || /\b(?:api|agent)\b/i.test(input))) {
    const field =
      input.match(/\b([a-z]\w*) (?:parameter|field)\b/i)?.[1] ??
      input.match(/\b(?:parameter|field) (?:called )?([a-z]\w*)\b/i)?.[1];
    if (
      field &&
      !/^(this|the|a|its|that|value|type|required|is|name|request|optional|for|of|in|does)$/i.test(
        field,
      )
    )
      ids.push(field);
  }
  const agent =
    /\b(?:conversational ai|voice agent|start agent|stop agent|agent.*(?:join|leave))\b/i.test(
      input,
    );
  const opIntent =
    methodQuestion.test(input) ||
    (follow &&
      /\b(stop|start|leave|join)\b/i.test(input) &&
      /\bagent\b/i.test(input));
  if (!ids.length && !opIntent && !(follow && fieldFollow.test(input))) return;
  const prior = prev?.url.split('#')[0];
  const focus = ids.at(-1)?.toLowerCase();
  const platform = /\bplatform\b/i.test(input);
  const legacy = /\bv2\b/i.test(input);
  const action = /\b(stop|leave|end)\b/i.test(input)
    ? 'stop'
    : /\b(start|join)\b/i.test(input)
      ? 'start'
      : '';
  const matches = [];
  for (const e of entries()) {
    const same = e.source.url === prior;
    if (agent && !e.lane.startsWith('convoai')) continue;
    if (
      (platform && e.lane === 'convoai-v2') ||
      (legacy && e.lane === 'convoai-platform')
    )
      continue;
    if (/cloud recording/i.test(input) && e.lane !== 'cloud-recording-rest')
      continue;
    if (action && opIntent && !e.id.includes(action)) continue;
    const fields = focus
      ? e.fields.filter(
          (f) =>
            f.path.toLowerCase() === focus ||
            f.path.toLowerCase().endsWith(`.${focus}`),
        )
      : [undefined];
    for (const field of fields) {
      const words = e.id.split('-').filter((w) => w.length > 2);
      const overlap = words.filter((w) =>
        input.toLowerCase().includes(w),
      ).length;
      const score =
        (same ? 10 : 0) +
        (page && new URL(e.source.url).pathname === page ? 5 : 0) +
        overlap * 2 +
        (agent && e.lane === 'convoai-v2' && !platform ? 1 : 0) +
        (action && e.id.startsWith(action) ? 2 : 0) +
        (field?.path.toLowerCase() === focus ? 2 : 0);
      if (!focus && !same && !overlap) continue;
      if (!focus && !agent && !follow && overlap < words.length) continue;
      matches.push({ e, field, score });
    }
  }
  matches.sort((a, b) => b.score - a.score);
  const best = matches[0];
  if (!best) {
    if (focus && (follow || agent))
      return {
        query: '',
        link: false,
        message:
          'I could not verify that field on this operation. Can you confirm its name and API version?',
      };
    return;
  }
  if (matches[1]?.score === best.score)
    return {
      query: '',
      link: false,
      message:
        'Which operation and product should I check for that field or endpoint?',
    };
  const { field, e } = best;
  if (!field && e.source.url === prior && !opIntent && prev?.field)
    return { query: prev.title, link: false, source: prev, action: 'reuse' };
  const source = field
    ? {
        ...e.source,
        field,
        url: e.source.url + (field.path.includes('.') ? `#${field.path}` : ''),
        excerpt: [
          e.source.title,
          e.source.endpoint,
          field.path,
          JSON.stringify(field),
        ].join('\n'),
      }
    : e.source;
  return {
    query: field?.path ?? e.id,
    source,
    link: /reference for|show .*link|send .*link|where .*documented/i.test(
      input,
    ),
    action: 'search',
    locate: !!field,
  };
}

const numbers: Record<string, number> = {
  zero: 0,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  fifteen: 15,
  twenty: 20,
  thirty: 30,
  forty: 40,
  fifty: 50,
  sixty: 60,
  seventy: 70,
  eighty: 80,
  ninety: 90,
};
function quantity(q: string) {
  const direct = q.match(/(?:^|[\s=])(-?\d+(?:\.\d+)?)\b/);
  if (direct) return Number(direct[1]);
  const hundreds = q
    .toLowerCase()
    .match(
      /\b(one|two|three|four|five|six|seven|eight|nine) hundred(?: and)?(?: (one|two|three|four|five|six|seven|eight|nine))?\b/,
    );
  if (hundreds) return numbers[hundreds[1]] * 100 + (numbers[hundreds[2]] ?? 0);
  const m = q
    .toLowerCase()
    .replace(/\bv\d+\b/g, '')
    .match(
      new RegExp(
        `\\b(\\d+(?:\\.\\d+)?|${Object.keys(numbers).join('|')})(?:[ -](one|two|three|four|five|six|seven|eight|nine))?\\b`,
      ),
    );
  return m ? (numbers[m[1]] ?? Number(m[1])) + (numbers[m[2]] ?? 0) : undefined;
}
export function exactAnswer(q: string, s: Source, fact?: Plan['fact']) {
  const f = s.field;
  if (!f) return s.endpoint && methodQuestion.test(q) ? s.endpoint : undefined;
  const desc = f.description ?? '';
  const seconds = /\bin seconds\b/i.test(desc);
  const render = (n: unknown) =>
    String(n) + (seconds && typeof n === 'number' ? ' seconds' : '');
  const n = quantity(
    q.replace(/\b(?:version\s+|v)(?:\d+(?:\.\d+)*|two|three)\b/gi, ''),
  );
  const converted =
    n === undefined
      ? undefined
      : n *
        (seconds && /\bhours?\b/i.test(q)
          ? 3600
          : seconds && /\bminutes?\b/i.test(q)
            ? 60
            : seconds && /\bmilliseconds?\b/i.test(q)
              ? 0.001
              : 1);
  if (
    converted !== undefined &&
    f.maximum != null &&
    converted > f.maximum &&
    /\b(?:set|pass|enter|use)\b/i.test(q) &&
    /\b(?:maximum|largest|highest|upper limit)\b/i.test(q)
  )
    return 'No. The maximum is ' + render(f.maximum) + '.';
  const idle =
    f.path === 'properties.idle_timeout' &&
    /does not exit due to channel idle timeout/.test(desc);
  if (idle && n === 0 && /set|setting|pass|use|specify|enter/i.test(q))
    return `Zero disables the idle timeout. ${f.default !== undefined ? `Omitting the field instead uses ${render(f.default)}.` : ''}`;
  if (idle && /forever|indefinitely|running time|session limit/i.test(q))
    return desc.match(/Regardless of[\s\S]*?hours\./)?.[0].replace(/\s+/g, ' ');
  if (
    idle &&
    /(?:when|timer).*start|start.*timer|when.*(?:leave|idle|exit)/i.test(q)
  )
    return 'The timer starts when all users listed in remote_rtc_uids have been detected as having left the channel.';
  if (
    /\b(range|bounds|minimum.*maximum)\b/i.test(q) &&
    f.minimum != null &&
    f.maximum != null
  )
    return `${f.minimum} to ${render(f.maximum)}.`;
  if (
    /\b(minimum|lowest|least|smallest|lower limit|min)\b/i.test(q) ||
    fact === 'min'
  )
    return f.minimum != null
      ? `${render(f.minimum)}.`
      : 'This schema does not specify a minimum.';
  if (
    /\b(maximum|highest|most|largest|upper limit|max)\b/i.test(q) ||
    fact === 'max'
  )
    return f.maximum == null
      ? 'This schema does not specify a maximum.'
      : seconds && /hours/i.test(q)
        ? `${f.maximum / 3600} hours.`
        : `${render(f.maximum)}.`;
  if (/\b(required|mandatory|optional)\b/i.test(q))
    return f.required
      ? 'It is required in its parent object.'
      : 'It is optional in its parent object.';
  if (/\b(type|integer|boolean|string)\b/i.test(q) && f.type)
    return `The documented type is ${f.type}.`;
  if (
    /default|omit|leave .*out|skip|not (?:set|send)|don.t (?:set|send|fill)|unspecified/i.test(
      q,
    ) ||
    fact === 'default'
  ) {
    if (f.default === undefined)
      return 'This schema does not specify a default.';
    const def = render(f.default);
    if (n !== undefined && typeof f.default === 'number')
      return converted === f.default
        ? `Yes, leaving it out uses ${def}.`
        : `No, leaving it out uses ${def}.`;
    return `If you omit it, the default is ${def}.`;
  }
  if (
    n !== undefined &&
    typeof f.minimum === 'number' &&
    typeof f.maximum === 'number' &&
    /set|use|pass|allowed|valid/i.test(q)
  ) {
    const value = converted ?? n;
    if (f.type === 'integer' && !Number.isInteger(value))
      return 'That is invalid. This field takes a whole number.';
    return value >= f.minimum && value <= f.maximum
      ? 'That is within the documented range.'
      : `That is outside the range of ${f.minimum} to ${render(f.maximum)}.`;
  }
}

let phrases: Map<string, string> | undefined;
// Derive multi-word field spelling from the same schema as the answer.
export function spokenFields(text: string) {
  if (!phrases) {
    phrases = new Map();
    for (const e of entries())
      for (const f of e.fields) {
        const name = f.path.split('.').at(-1);
        if (name && /^[a-z]+(?:_[a-z]+)+$/.test(name))
          phrases.set(name.replaceAll('_', ' '), name);
      }
  }
  let clean = text
    .replace(/\bu i d(s)?\b/gi, 'UID$1')
    .replace(/\bidle time out\b/gi, 'idle timeout');
  for (const [spoken, key] of phrases)
    if (clean.toLowerCase().includes(spoken))
      clean = clean.replace(new RegExp(`\\b${spoken}\\b`, 'gi'), key);
  return clean;
}
