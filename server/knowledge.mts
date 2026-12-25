import { readFileSync } from 'node:fs';
import type { Entry } from './schema.mts';
export const knowledge: {
  revision: string;
  operations: Entry[];
  pages: Record<string, string>;
} = JSON.parse(
  readFileSync(new URL('./knowledge.json', import.meta.url), 'utf8'),
);
