import { z } from 'zod';
import type { Source } from './retrieval.mts';

const payload = z.object({
  hits: z.array(
    z.object({
      url: z.string(),
      title: z.string().optional(),
      section: z.string().optional(),
      content: z.string(),
    }),
  ),
});

// Explicit opt-in English document lookup. Never send session transcripts,
// user identifiers, selected code blocks or arbitrary URLs to this provider.
export async function englishDocument(
  term: string,
  signal: AbortSignal,
): Promise<Source | undefined> {
  if (
    !/^[A-Za-z][\w .-]{1,100}$/.test(term) ||
    /[a-f0-9]{24,}|[\w-]{55,}/i.test(term)
  )
    return;
  term = term.replace(/\bwebrtc\b/gi, 'Web RTC');
  const facet = /\brtc\b/i.test(term)
    ? 'rtc'
    : /cloud recording/i.test(term)
      ? 'cloud-recording'
      : undefined;
  const platform = term
    .match(/\b(web|android|ios|flutter|windows|unity)\b/i)?.[0]
    .toLowerCase();
  const query =
    facet === 'rtc'
      ? term
          .replace(/\b(web|android|ios|flutter|windows|unity|rtc)\b/gi, '')
          .trim()
      : term;
  const response = await fetch('https://mcp.agora.io', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: {
        name: 'algolia_search_index_docs_portal_en',
        arguments: {
          sessionId: crypto.randomUUID(),
          userIntent: 'Look up official English developer documentation',
          queries: [
            {
              query:
                facet === 'rtc' && query.toLowerCase() === 'token'
                  ? 'Token authentication'
                  : query || term,
              ...(platform ? { facet_platform: [platform] } : {}),
              ...(facet ? { facet_product: [facet] } : {}),
            },
          ],
          hitsPerPage: 35,
          attributesToRetrieve: ['title', 'url', 'content', 'section'],
        },
      },
    }),
    signal: AbortSignal.any([signal, AbortSignal.timeout(8000)]),
  });
  if (!response.ok) throw Error('English documentation unavailable');
  const body = await response.text();
  const result = JSON.parse(body.match(/^data: *(.*)$/m)?.[1] ?? body).result;
  if (!result || result.isError)
    throw Error('English documentation unavailable');
  const data = payload.parse(JSON.parse(result.content[0].text));
  const terms = term.toLowerCase().split(/\s+/);
  const candidates: Source[] = [];
  for (const hit of data.hits) {
    if (!URL.canParse(hit.url, 'https://docs.agora.io')) continue;
    const url = new URL(hit.url, 'https://docs.agora.io');
    if (
      !['https://docs.agora.io', 'https://api-ref.agora.io'].includes(
        url.origin,
      ) ||
      /^\/zh(?:-cn)?(?:\/|$)/i.test(url.pathname) ||
      url.username ||
      url.password ||
      url.search ||
      !hit.content.trim()
    )
      continue;
    if (
      /release-notes|changelog/.test(url.pathname) &&
      !/release|change/i.test(term)
    )
      continue;
    if (facet && !url.pathname.includes(`/${facet}/`)) continue;
    if (
      platform &&
      /\/(web|android|ios|flutter|windows|unity)(?:\/|$)/.test(url.pathname) &&
      !url.pathname.split('/').includes(platform)
    )
      continue;
    if (
      terms.some((t) => t.includes('_')) &&
      !hit.section?.toLowerCase().includes(term.toLowerCase()) &&
      !url.hash.toLowerCase().includes(term.toLowerCase())
    )
      continue;
    const text = [
      hit.title,
      hit.section,
      hit.content,
      url.pathname.replaceAll('-', ' '),
    ]
      .join(' ')
      .toLowerCase();
    if (!terms.every((t) => t === platform || text.includes(t))) continue;
    if (
      terms.some(
        (t) => t.includes('_') && !hit.content.toLowerCase().includes(t),
      )
    )
      continue;
    candidates.push({
      title: hit.title || hit.section || term,
      url: url.href,
      excerpt: hit.content.slice(0, 1800),
    });
  }
  if (/quickstart/i.test(term)) {
    const guide = candidates.find(
      (s) =>
        s.title.toLowerCase() === term.toLowerCase() &&
        /get-started\/quickstart/.test(s.url),
    );
    if (guide) {
      const paragraphs = candidates.filter(
        (s) => s.url === guide.url && s.excerpt.length > 65,
      );
      const steps = paragraphs.sort(
        (a, b) =>
          Number(/sign in|install/i.test(b.excerpt)) -
          Number(/sign in|install/i.test(a.excerpt)),
      );
      if (steps.length)
        return {
          ...guide,
          excerpt: [...new Set(steps.map((s) => s.excerpt))]
            .join('\n')
            .slice(0, 1800),
        };
    }
  }
  const rank = (s: Source) =>
    Number(
      s.excerpt.length > 120 &&
        !/function |=>|import |#include|[{};]/.test(s.excerpt),
    ) *
      2 +
    Number(/Web|AgoraRTC|javascript/i.test(s.excerpt) && platform === 'web') +
    Number(/token server/i.test(s.excerpt) && /token/i.test(term)) +
    Number(
      /authentication-workflow|token-authentication/.test(s.url) &&
        /token/i.test(term),
    ) *
      5 +
    Number(s.title.toLowerCase().includes(term.toLowerCase())) * 2 +
    (/\b(stop|update|delete|query|endpoint|interrupt|terminate|leave)\b/i.test(
      term,
    )
      ? 5 * Number(/api-reference|api-ref/.test(s.url)) +
        3 * Number(/\b(GET|POST|PATCH|PUT|DELETE)\s+\//i.test(s.excerpt)) -
        4 * Number(/overview|introduction|quick-?start/.test(s.url))
      : Number(/overview|introduction|quick-start/.test(s.url)));
  return candidates.sort((a, b) => rank(b) - rank(a))[0];
}
