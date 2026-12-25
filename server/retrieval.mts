import type { Field } from './schema.mts';
export type Source = {
  title: string;
  url: string;
  excerpt: string;
  field?: Field;
  endpoint?: string;
};
export type Turn = {
  alternatives?: string[];
  related?: Source[];
  callId?: string;
  turnId?: string | number;
  unresolved?: boolean;
  confirmation?: string;
  question: string;
  answer: string;
  query: string;
  source?: Source;
};

export { englishDocument as retrieve } from './english.mts';
export function requestedProduct(text: string) {
  return text
    .match(
      /\b(?:rtc|rtm|cloud recording|conversational ai|speech to text|interactive whiteboard)\b/i,
    )?.[0]
    .toLowerCase();
}
