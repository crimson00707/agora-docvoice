import { actionPlan, weakOperation } from './actions.mts';
import type { Plan } from './agent.mts';

import type { Decide } from './decision.mts';

function platformOf(q: string) {
  return q
    .match(/\b(ios|android|web|flutter|unity|windows|macos)\b/i)?.[0]
    .toLowerCase();
}

import {
  requestedProduct,
  type retrieve,
  type Source,
  type Turn,
} from './retrieval.mts';

export function evidenceId(s: Source) {
  return new Bun.CryptoHasher('sha256')
    .update(`${s.url}\n${s.excerpt}`)
    .digest('hex')
    .slice(0, 20);
}
export function taskState(history: Turn[]) {
  const last = history.at(-1);
  const recent = [...history].reverse();
  const preference = recent.find((t) =>
    /(?:from now on|always).*(?:brief|short|detailed)/.test(t.question),
  );
  const version = recent
    .filter((t) => last?.source && t.source?.url === last.source.url)
    .map(
      (t) =>
        t.question.match(/(?:version|SDK|\bv)\s*(\d+\.\d+(?:\.\d+)?)/i)?.[1],
    )
    .find(Boolean);
  return {
    goal: last?.query,
    ...(version ? { version } : {}),
    ...(preference
      ? {
          style: /brief|short/.test(preference.question) ? 'brief' : 'detailed',
        }
      : {}),
    product: last?.source?.title,
    platform: last && platformOf(last.query),
    pending: last?.unresolved ? last.answer : undefined,
    alternatives: last?.alternatives,
    evidence: last?.source
      ? [last.source, ...(last.related ?? [])].map((s) => ({
          id: evidenceId(s),
          title: s.title,
        }))
      : [],
  };
}
export async function execute(
  plan: Plan,
  input: string,
  history: Turn[],
  signal: AbortSignal,
  lookup: typeof retrieve,
  decide?: Decide,
) {
  const constraints = taskState(history);
  // A correction excludes a result only for this retrieval, never for future requests.
  const excluded = new Set(plan.exclude ? [plan.exclude] : []);
  let attempts = 0;
  let insufficient = false;
  const read = async (p: Plan) => {
    signal.throwIfAborted();
    if (!p.source && !p.query) return;
    if (!p.source) attempts++;
    const s = p.source ?? (await lookup(p.query, signal));
    signal.throwIfAborted();
    if (!s || excluded.has(s.url) || !s.excerpt.trim()) return;
    if (weakOperation(p, input, s)) {
      insufficient = true;
      excluded.add(s.url);
      return;
    }
    const version =
      input.match(/(?:version|SDK|\bv)\s*(\d+\.\d+(?:\.\d+)?)/i)?.[1] ??
      (p.source ? constraints.version : undefined);
    if (version && !s.excerpt.split(/[^\d.]+/).includes(version)) {
      plan.message =
        'The source does not confirm that version. Which SDK are you using?';
      return;
    }
    return s;
  };
  const other: Plan | undefined = plan.second
    ? { query: plan.second, link: false, source: plan.related?.[0] }
    : undefined;
  let [source, second] = await Promise.all([
    read(plan),
    other ? read(other) : undefined,
  ]);
  // One follow-up decision per turn. Never silently broaden a field, platform or product.
  const missing = !source ? plan : other && !second ? other : undefined;
  if (
    missing?.query &&
    decide &&
    !plan.message &&
    (!missing.source || insufficient) &&
    !/\w+[._]\w+/.test(missing.query)
  ) {
    const retry = await decide(input, history, signal, {
      failed: missing.query,
      found: (source ?? second)?.title,
      locale: plan.locale,
    }).catch(() => undefined);
    signal.throwIfAborted();
    const q = retry?.query;
    const product = missing.product ?? requestedProduct(missing.query);
    const platform = platformOf(missing.query);
    if (
      retry?.action === 'search' &&
      q &&
      q !== missing.query &&
      (!platform || platformOf(q) === platform) &&
      (!product || requestedProduct(q) === product) &&
      (!other || q !== (missing === plan ? other : plan).query)
    ) {
      const candidate = insufficient
        ? actionPlan(q, history.at(-1)?.source)
        : undefined;
      const revised = { ...missing, source: undefined, query: q, ...candidate };
      const hit = await read(revised);
      if (hit && missing === plan) {
        source = hit;
        if (insufficient) {
          plan.source = hit;
          plan.related = undefined;
          plan.action = 'search';
          plan.verified = candidate?.verified;
        }
        plan.query = revised.query;
      } else if (hit) second = hit;
    } else if (retry?.action === 'ask' && retry.clarification)
      plan.message = retry.clarification;
  }
  if (other) {
    if (!source || !second || second.url === source.url) {
      source = undefined;
      plan.message ??= 'Which two products or APIs should I compare?';
    } else plan.related = [second];
  }
  plan.related = plan.related?.filter((s) => !excluded.has(s.url));

  return { source, attempts };
}
