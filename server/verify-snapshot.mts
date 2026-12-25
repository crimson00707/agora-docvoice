import assert from 'node:assert/strict';
import { knowledge } from './knowledge.mts';
import { routes } from './routes.mts';
import { guide } from './guides.mts';
import { schemaPlan } from './schema.mts';
const operations = knowledge.operations;
assert.ok(operations.length >= 90);
assert.ok(new Set(operations.map((x) => x.lane)).size >= 8);
for (const entry of operations) {
  assert.ok(entry.source.url.startsWith('https://docs.agora.io/en/'));
  assert.ok(
    entry.source.title && entry.source.endpoint && entry.source.excerpt,
  );
}
for (const [, path] of routes) assert.ok(knowledge.pages[path]?.trim(), path);
assert.ok(Object.keys(knowledge.pages).length >= 33);
assert.match(guide('Call Inspector')!.url, /call-search$/);
assert.match(
  schemaPlan('Start Agent API idle_timeout default?', undefined)?.source?.url ??
    '',
  /join#properties.idle_timeout$/,
);
console.log('English guide and OpenAPI snapshot checks passed');
