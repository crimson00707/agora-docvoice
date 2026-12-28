import data from './knowledge.json' with { type: 'json' };
import type { Entry } from './schema.mts';
export const knowledge: {
  revision: string;
  operations: Entry[];
  pages: Record<string, string>;
} = data as unknown as typeof knowledge;
