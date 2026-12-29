import { z } from 'zod';
import { hasQuestion, stopped } from './guard.mts';
import type { Turn } from './retrieval.mts';
import { spokenFields } from './schema.mts';

const message = z.object({
  role: z.string(),
  content: z.unknown(),
  turn_id: z.union([z.number(), z.string()]).optional(),
  metadata: z.object({ interrupted: z.boolean().optional() }).nullish(),
});
export const voiceBody = z.object({
  stream: z.literal(true),
  messages: z.array(message).min(1),
});
type Message = z.infer<typeof message>;

export function messageText(m: Message) {
  if (typeof m.content === 'string') return m.content.trim();
  if (Array.isArray(m.content))
    return m.content
      .filter((p) => p?.type === 'text' && typeof p.text === 'string')
      .map((p) => p.text)
      .join('\n')
      .trim();
  return '';
}

export function questionBody(raw: string) {
  return raw
    .trim()
    .replace(/^(?:(?:thanks|thank you|okay|ok|um|uh)\b[\s,.!?]*)+/i, '')
    .trim();
}
export function social(text: string) {
  return /^(hi|hey|hello)[,.!?]*$/i.test(text)
    ? 'Hi! Which Agora feature can I help with?'
    : undefined;
}
// A topic command can be a whole utterance or a prefix to the new question.
// Keep the transcript intact and strip only the command for retrieval.
export function newTopic(text: string) {
  // ASR can merge the tail of a previous turn with a new command.
  const boundaries = [
    0,
    ...Array.from(
      text.matchAll(
        /[。！？!?]|\.(?=\s)|[，,](?=\s*(?:let['’]?s|new topic|switch topics))/giu,
      ),
      (m) => m.index + 1,
    ),
  ];
  for (const index of boundaries.reverse()) {
    const next = topicPrefix(text.slice(index));
    if (next !== undefined) return next;
  }
}
function topicPrefix(text: string) {
  const late = text
    .trim()
    .match(
      /^(?:one last (?:thing|question)[,. ]+)?(?:(?:actually|well|okay)[, ]+)?(?:this is|it['’]s|i have a question about) (?:a |an )?(?:different|new|another) (?:product|subject|topic)\b[\s,.!?:-]*/i,
    );
  if (late) return text.trim().slice(late[0].length);
  const english = text
    .trim()
    .match(
      /^(?:(?:ok(?:ay)?|well|so|right|um|uh|now|please|actually)\b[\s,.!]+)*(?:(?:let['’]?s|let us|can we|could we|i(?:['’]d like| want) to)\s+)?(?:(?:change|switch|changing|switching)\s+(?:(?:the|our|a|to a new|to another)\s+)?(?:topics?|subjects?)|(?:new|different|another)\s+(?:topic|question|subject)|move on to (?:another|a new) topic)\b(?:\s+(?:now|please|to)\b)?[\s,.!?;:—-]*/i,
    );
  if (english) return text.trim().slice(english[0].length).trim();
}
export function spokenQuestion(raw: string, _history: Turn[]) {
  let text = questionBody(raw)
    .replace(
      /\b(?:agara|agra)\b(?=\s+(?:analytics|web|rtc|skills|sdk|mcp|cloud|conversational|python|speech|console|video))/gi,
      'Agora',
    )
    .replace(/\bversion (?:two|2|to(?= release notes))\b/gi, 'v2')
    .replace(/\bclient request (?:scene|seen)\b/gi, 'clientRequest.scene')
    .replace(
      /\b(video|voice|audio)[, ]+c[ .-]+a[ .-]+l[ .-]+l(?:[ .-]+s)?\b/gi,
      '$1 calls',
    )
    .replace(/\br\s+t\s+c\b/gi, 'RTC')
    .replace(/\bweb rtc\b/gi, 'WebRTC')
    .replace(/\bm\s+c\s+p\b/gi, 'MCP')
    .replace(/\ba\s+s\s+r\b/gi, 'ASR')
    .replace(/\bangra analytics\b/gi, 'Agora Analytics')
    .replace(
      /\bleave captions\b(?=\s*(?:[.!?]|,?\s*not\b|$))/gi,
      'live captions',
    )
    .replace(/\br\s+t\s+m\b/gi, 'RTM');
  if (
    /rtc|authenticat|renew|expir/i.test(
      `${text} ${_history.at(-1)?.query ?? ''}`,
    )
  )
    text = text.replace(/\btoucan\b/gi, 'token');
  if (
    /field|parameter|agent|api|default|timeout/i.test(
      `${text} ${_history.at(-1)?.query ?? ''}`,
    )
  )
    text = spokenFields(text);
  return text;
}
// The engine may resend earlier turns, including the part actually spoken before interruption.
export function mergeHistory(
  saved: Turn[],
  messages: Message[],
  callId?: string,
  scopedHistory = false,
) {
  const turns = saved.slice();
  let user: Message | undefined;
  for (const m of messages.slice(0, -1)) {
    if (m.role === 'user') {
      user = m;
      continue;
    }
    if (!user || m.role !== 'assistant') continue;
    const question = messageText(user);
    const turnId = user.turn_id;
    user = undefined;
    const answer = messageText(m);
    if (
      !hasQuestion(question) ||
      !hasQuestion(questionBody(question)) ||
      social(question) ||
      answer.endsWith(stopped) ||
      (!answer && !m.metadata?.interrupted)
    )
      continue;
    const match = [...turns]
      .reverse()
      .find(
        (t) =>
          t.callId === callId &&
          t.question === question &&
          (turnId !== undefined
            ? t.turnId === turnId
            : t.answer === answer ||
              (m.metadata?.interrupted && t.answer.startsWith(answer))),
      );
    if (match) {
      turns[turns.indexOf(match)] = { ...match, answer };
      continue;
    }
    if (scopedHistory) continue;

    turns.push({
      question,
      answer,
      query: spokenQuestion(question, turns),

      turnId,
      callId,
    });
  }
  return turns.slice(-15);
}

// Clarifications never count as topics. After a failed turn, "go back"
// means resume the last success. Otherwise move to the preceding subject.
export function resumeTopic(
  input: string,
  turns: Turn[],
  archive: Turn[] = [],
) {
  const target = input
    .trim()
    .replace(
      /^(?:never ?mind(?: that)?|forget (?:that|it)|sorry|okay|actually|please)[,.! ]+/i,
      '',
    )
    .replace(
      /\b((?:last|previous|earlier) (?:topic|subject|question)) (?:that )?we (?:were )?(?:discussing|talking about|discussed)\b/i,
      '$1',
    )
    .match(
      /^(?:(?:so|okay|please|well|actually|now|can we|could we|let['’]s|i want to|i'd like to)[, .]+)*(?:(?:go |get |come |switch )?back to|return to|resume|go back|get back)\s*(?:the |our )?(.*?)[.!?]*$/i,
    )?.[1];
  if (target === undefined) return;
  const recent = [...turns].reverse().find((t) => t.source);
  const original = /^(?:original|first) (?:topic|question|subject)$/i.test(
    target,
  );
  const generic =
    !target ||
    /^(?:(?:previous|last|earlier) (?:topic|question|subject)|what we were (?:talking about|discussing)(?: before)?|where we left off)$/i.test(
      target,
    );
  const words = target.toLowerCase().match(/[a-z0-9_]+/g) ?? [];
  const candidates = [...archive, ...turns].filter((t) => t.source);
  const match = original
    ? candidates[0]
    : candidates.reverse().find((t) => {
        if (generic)
          return (
            turns.at(-1)?.unresolved ||
            !recent ||
            t.source?.url !== recent.source?.url
          );
        const names: string[] =
          (
            t.source?.title +
            ' ' +
            t.source?.url.split('/en/').at(-1) +
            ' ' +
            t.query
          )
            .toLowerCase()
            .match(/[a-z0-9_]+/g) ?? [];
        return words.length > 0 && words.every((w) => names.includes(w));
      });
  if (!match && generic && recent) return { turn: recent, fromArchive: false };
  if (!match) return generic || original ? { missing: true } : undefined;
  return { turn: match, fromArchive: archive.includes(match) };
}
