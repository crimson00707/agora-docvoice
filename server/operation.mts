import { knowledge } from './knowledge.mts';
import type { Source } from './retrieval.mts';
import type { Entry, Field } from './schema.mts';
import type { Plan } from './agent.mts';

// Resolve operation and field scope separately. Only consider aliases inside a known operation.
const intents: [RegExp, string, string?][] = [
  [
    /\b(?:list (?:the )?channels|channel list|query channels)\b/i,
    'cma-query-channel-list',
  ],
  [/\b(?:peer|one.to.one|direct) messages?\b/i, 'send-peer-message'],
  [
    /\b(?:creat(?:e|ing)|generat(?:e|ing)).*streaming key/i,
    'create-media-gateway-streaming-key',
  ],
  [/\bbuilder token/i, 'acquire-cloud-transcoding-builder-token'],
  [
    /\b(?:speech.to.text|transcription)\b.*\bjoin\b|\bjoin\b.*speech.to.text/i,
    'join',
    'speech-to-text-rest',
  ],
  [
    /\b(?:acquir\w*|obtain\w*)\b.*\b(?:resource|cloud recording)\b|cloud recording.*acquir/i,
    'acquire-cloud-recording-resource',
  ],
  [/\bcreate agent\b/i, 'create-agent', 'convoai-platform'],
  [/\bstart agent\b/i, 'start-agent', 'convoai-v2'],
];
function plain(s: string) {
  return s
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .replace(/[_.-]+/g, ' ')
    .trim();
}
function unique(fields: Field[]) {
  return fields.filter(
    (f, i) => fields.findIndex((o) => o.path === f.path) === i,
  );
}
function sourceFor(e: Entry, f?: Field): Source {
  if (!f) return e.source;
  return {
    ...e.source,
    field: f,
    url: e.source.url + (f.path.includes('.') ? '#' + f.path : ''),
    excerpt: [
      e.source.title,
      e.source.endpoint,
      f.path,
      JSON.stringify(f),
    ].join('\n'),
  };
}
function resolved(e: Entry, fields: Field[], result?: string): Plan {
  const source = sourceFor(e, fields[0]);
  return {
    query: fields.map((f) => f.path).join(', ') || e.id,
    source,
    link: false,
    action: 'search',
    locate: !!fields.length,
    related: fields.slice(1).map((f) => sourceFor(e, f)),
    verified: result,
  };
}
export function operationPlan(q: string, last?: Source): Plan | undefined {
  const prior = knowledge.operations.find(
    (e) => e.source.url === last?.url.split('#')[0],
  );
  const explicit = intents.find(([re]) => re.test(q));
  const fieldIntent =
    /\b(?:fields?|defaults?|omit|optional|required|mandatory|minimum|maximum|largest|smallest|how many|limit|request body|enabled?|set|top.level|page|languages?)\b/i.test(
      q,
    );
  if (/\b(?:start.*stop|stop.*start)\b/i.test(q) && !fieldIntent) return;
  const [, id, lane] = explicit ?? [];
  let e = explicit
    ? knowledge.operations.find(
        (x) => x.id === id && (!lane || x.lane === lane),
      )
    : prior;
  if (!e) return;
  if (
    !explicit &&
    /\b(?:different|switch|instead|new topic|other product|unrelated)\b/i.test(
      q,
    )
  )
    return;
  const all = unique(e.fields);
  const top = all.filter(
    (f) =>
      !f.path.includes('.') && !e.source.endpoint?.includes('{' + f.path + '}'),
  );
  const text = ' ' + plain(q).replace(/[^a-z0-9]+/g, ' ') + ' ';
  if (e.lane === 'speech-to-text-rest' && e.id === 'join') {
    const langs = all.find((f) => f.path === 'languages' && f.type === 'array');
    const desc = langs?.description;
    const limit = desc?.match(/up to (\w+) languages/i)?.[0];
    if (
      langs &&
      limit &&
      (/languages?/i.test(q) ||
        (last?.field?.path === 'languages' &&
          /at once|how many|quality|cost/i.test(q)))
    ) {
      if (
        /quality|cost/i.test(q) &&
        /affect both quality and cost/i.test(desc!)
      )
        return resolved(
          e,
          [langs],
          'Yes. Selecting multiple transcription languages can affect both quality and cost.',
        );
      if (/how many|at once|maximum|limit|support|specify/i.test(q))
        return resolved(
          e,
          [langs],
          'The join request supports ' + limit + ' at a time.',
        );
    }
  }
  if (!explicit && !fieldIntent) return;
  if (
    !explicit &&
    /\b(?:api|rest|sdk)\b/i.test(q) &&
    !/(?:this|that|same) (?:api|endpoint)/i.test(q)
  )
    return;
  if (
    /\b(required|mandatory|must|need|require[sd]?)\b/i.test(q) &&
    /\bfields?\b/i.test(q) &&
    !/field called/i.test(q)
  ) {
    const parent = top.find(
      (f) => f.type === 'object' && text.includes(' ' + plain(f.path) + ' '),
    );
    const scope = parent
      ? all.filter(
          (f) =>
            f.path.startsWith(parent.path + '.') &&
            f.path.split('.').length === 2,
        )
      : top;
    const req = scope.filter((f) => f.required);
    if (
      req.length &&
      req.length <= 12 &&
      (explicit || /request body|top.level|that call|fields inside/i.test(q))
    )
      return resolved(
        e,
        [],
        'Required ' +
          (parent ? 'fields under ' + parent.path : 'request fields') +
          ': ' +
          req.map((f) => f.path).join(', ') +
          '.',
      );
  }
  if (
    explicit &&
    e.id === 'acquire-cloud-transcoding-builder-token' &&
    !fieldIntent &&
    /acquire|obtain|get/i.test(q)
  ) {
    const names = top.filter((f) => f.required).map((f) => f.path);
    return resolved(
      e,
      [],
      'Use ' +
        e.source.endpoint +
        ' with ' +
        names.join(' and ') +
        ' in the request body.',
    );
  }
  const hits = all.filter((f) => {
    const name = plain(f.path);
    if (
      name === 'name' &&
      text.includes(' agent name ') &&
      !/\bname or\b/i.test(q)
    )
      return false;
    if (
      name === 'name' &&
      !/field called|\bname\b.*(?:required|optional)|\bname or\b/i.test(q)
    )
      return false;
    return (
      text.includes(' ' + name + ' ') ||
      (name.startsWith('enable ') && text.includes(' ' + name.slice(7) + ' '))
    );
  });
  const fields = hits.filter(
    (f) => !hits.some((other) => other.path.startsWith(f.path + '.')),
  );
  if (
    e.id === 'cma-query-channel-list' &&
    /first page|page number|page index/i.test(q) &&
    !/page size|page_size/i.test(q)
  ) {
    const page = all.find((f) => f.path === 'page_no');
    if (
      page &&
      /first page/i.test(page.description ?? '') &&
      page.default != null
    )
      return resolved(
        e,
        [page],
        'The first page is page number ' + page.default + '.',
      );
  }
  if (
    e.id === 'start-agent' &&
    /name or agent[ _]name|agent[ _]name or name/i.test(q)
  ) {
    const f = top.find((x) => x.path === 'name');
    if (f) return resolved(e, [f], 'Use name for Start Agent, not agent_name.');
  }
  if (!fieldIntent || !fields.length) return;
  if (/\b(?:link|citation|reference for|where .*documented)\b/i.test(q))
    return { ...resolved(e, fields), link: true };
  if (fields.length > 1 && /defaults?/i.test(q))
    return resolved(
      e,
      fields,
      fields
        .map(
          (f) =>
            f.path +
            ': ' +
            (f.default === undefined
              ? 'no documented default'
              : String(f.default)),
        )
        .join('; ') + '.',
    );
  if (fields.length !== 1) return;
  const f = fields[0];
  if (/required|mandatory|optional/i.test(q))
    return resolved(
      e,
      [f],
      (f.required ? 'Required' : 'Optional') + ': ' + f.path + '.',
    );
  if (/default/i.test(q) && typeof f.default === 'boolean')
    return resolved(
      e,
      [f],
      f.path + ' is ' + (f.default ? 'enabled' : 'disabled') + ' by default.',
    );
  return resolved(e, [f]);
}
