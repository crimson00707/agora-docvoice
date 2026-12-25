import type { Source } from './retrieval.mts';
export function sourcesFor(sentence: string, sources: Source[]) {
  if (sources.length <= 1) return sources;
  const named = sources.filter((s) =>
    sentence.includes(s.title.replace(/overview$/, '')),
  );
  return named.length ? named : sources;
}
// Check completed sentences before publishing to the TTS stream. Do not
// trust prices, links or API values invented by a generative model.
export function supportedSentence(text: string, evidence: string) {
  if (
    /^(?:sure|okay|ok|of course|yes|no|absolutely|certainly|here you go|no problem|happy to help)[\s,.!:]*$/i.test(
      text.trim(),
    )
  )
    return false;
  if (/\p{Script=Han}|^\s*[[{"]\s*["{]/u.test(text)) return false;
  if (/https?:|www\.|\]\(|\bdocs\.agora\.io/i.test(text)) return false;
  for (const claim of text.match(
    /time-limited|number of uses|unlimited|free tier|expires? (?:in|after)|automatically renews?/gi,
  ) ?? [])
    if (!evidence.toLowerCase().includes(claim.toLowerCase())) return false;
  const literals = evidence.match(/-?\d+(?:\.\d+)?/g) ?? [];
  for (const n of text.match(/-?\d+(?:\.\d+)?/g) ?? [])
    if (!literals.some((value) => value === n)) return false;
  for (const field of text.match(/\b[a-zA-Z]\w*(?:_\w+|\.\w+)+\b/g) ?? [])
    if (!evidence.includes(field)) return false;
  if (
    /\bfree of charge\b|\bat no cost\b/i.test(text) &&
    !/\bfree of charge\b|\bat no cost\b/i.test(evidence)
  )
    return false;
  return true;
}
