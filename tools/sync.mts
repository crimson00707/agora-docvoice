import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { load } from 'js-yaml';
import type { Source } from '../server/retrieval.mts';
import type { Field, Entry } from '../server/schema.mts';
import { routes } from '../server/routes.mts';
if (!process.argv[2]) throw Error('Pass a trusted docs-portal checkout path');
const root = resolve(process.argv[2]);
const revision = execFileSync('git', ['-C', root, 'rev-parse', 'HEAD'], {
  encoding: 'utf8',
}).trim();
const { getOpenApiLanes, getOpenApiLaneLocales, getOpenApiEndpointUrl } =
  await import(pathToFileURL(join(root, 'src/lib/openapi/lanes.ts')).href);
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
type Operation = {
  operationId: string;
  requestBody?: { content?: { 'application/json'?: { schema?: Schema } } };
  parameters?: {
    name: string;
    schema?: Schema;
    required?: boolean;
    description?: string;
  }[];
};
type Spec = { paths: Record<string, Record<string, Operation>> };
function entries() {
  const result: Entry[] = [];
  for (const lane of getOpenApiLanes()) {
    if (!getOpenApiLaneLocales(lane).includes('en')) continue;
    const spec = load(
      readFileSync(join(root, lane.sourcePath.en), 'utf8'),
    ) as Spec;
    const resolve = (x: Schema): Schema => {
      if (!x.$ref?.startsWith('#/')) return x;
      return (
        (x.$ref
          .slice(2)
          .split('/')
          .reduce<unknown>(
            (o, k) => (o as Record<string, unknown>)?.[k],
            spec,
          ) as Schema) ?? {}
      );
    };
    for (const [route, ops] of Object.entries(spec.paths)) {
      for (const [method, op] of Object.entries(ops)) {
        const id = op.operationId;
        if (!id || !Object.hasOwn(lane.operations, id)) continue;
        const title = lane.operations[id].title.en;
        const url = `https://docs.agora.io${getOpenApiEndpointUrl(lane, 'en', id)}`;
        const endpoint = `${method.toUpperCase()} ${route}`;
        const fields: Field[] = [];
        function walk(
          raw: Schema,
          path: string,
          required: boolean,
          seen: Schema[],
        ) {
          const node = resolve(raw);
          if (seen.includes(node) || seen.length > 16) return;
          const next = [...seen, node];
          if (path)
            fields.push({
              path,
              required,
              type: node.type,
              default: node.default,
              minimum: node.minimum,
              maximum: node.maximum,
              description: raw.description ?? node.description,
              enum: node.enum,
            });
          for (const [name, value] of Object.entries(node.properties ?? {}))
            walk(
              value,
              path ? `${path}.${name}` : name,
              !!node.required?.includes(name),
              next,
            );
          if (node.items) walk(node.items, path, false, next);
          for (const part of node.allOf ?? []) walk(part, path, required, next);
        }
        const schema = op.requestBody?.content?.['application/json']?.schema;
        if (schema) walk(schema, '', true, []);
        for (const p of op.parameters ?? [])
          if (p.name && p.schema)
            walk(
              {
                ...p.schema,
                description: p.description ?? p.schema.description,
              },
              p.name,
              !!p.required,
              [],
            );
        result.push({
          id,
          lane: lane.id,
          fields,
          source: {
            title,
            url,
            endpoint,
            excerpt: [
              title,
              endpoint,
              `Request fields: ${fields
                .map((f) => f.path)
                .slice(0, 35)
                .join(', ')}`,
            ].join('\n'),
          },
        });
      }
    }
  }
  return result;
}
const operations = entries();
const pages: Record<string, string> = {};
for (const [, path] of routes) {
  for (const ext of ['mdx', 'md']) {
    const file = Bun.file(join(root, 'content/docs/en', path + '.' + ext));
    if (await file.exists()) {
      pages[path] = (await file.text()).replace(
        /\{\/\*[\s\S]*?\*\/\}|<!--[\s\S]*?-->|~~~[\s\S]*?~~~|`{3}[\s\S]*?`{3}/g,
        '',
      );
      break;
    }
  }
  if (!pages[path]) throw Error('Missing English guide: ' + path);
}
if (!operations.length) throw Error('No published operations');
const output = new URL('../server/knowledge.json', import.meta.url);
const tmp = new URL('knowledge.tmp', output);
writeFileSync(
  tmp,
  JSON.stringify({ revision, operations, pages }, null, 2) + '\n',
);
renameSync(tmp, output);
console.log(
  revision,
  operations.length,
  'operations',
  Object.keys(pages).length,
  'guides',
);
