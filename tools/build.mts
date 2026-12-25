import { Scanner } from '@tailwindcss/oxide';
import { compile } from '@tailwindcss/node';
import { readFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { build } from 'bun';
const base = resolve('widget/src');
const compiler = await compile(
  readFileSync(resolve(base, 'style.css'), 'utf8'),
  { base, onDependency: () => {} },
);
const scanner = new Scanner({ sources: [] });
const files = [...new Bun.Glob('*.tsx').scanSync({ cwd: base })]
  .filter((f) => !f.includes('.test.'))
  .sort();
const candidates = scanner.scanFiles(
  files.map((file) => ({
    content: readFileSync(resolve(base, file), 'utf8'),
    extension: 'tsx',
  })),
);
const compiled = compiler.build(candidates);
// Shadow trees do not consistently register @property. Supply the same
// non-inherited defaults locally, without touching the host stylesheet.
const defaults = Array.from(
  compiled.matchAll(/@property (--tw-[\w-]+)\s*\{([^}]+)\}/g),
  ([, name, body]) => {
    const initial = body.match(/initial-value:\s*([^;]+)/)?.[1] ?? 'initial';
    return name + ':' + initial + ';';
  },
);
const css =
  readFileSync(resolve(base, 'theme.css'), 'utf8') +
  '@layer base {*,::before,::after{' +
  defaults.join('') +
  '}}' +
  compiled;
const result = await build({
  entrypoints: ['widget/src/index.tsx'],
  outdir: 'widget/dist',
  target: 'browser',
  format: 'esm',
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  minify: true,
  define: {
    DOCVOICE_CSS: JSON.stringify(css),
    'process.env.NODE_ENV': '"production"',
  },
});
if (!result.success) throw new AggregateError(result.logs);
mkdirSync('widget/dist', { recursive: true });
copyFileSync('LICENSE', 'widget/LICENSE');
