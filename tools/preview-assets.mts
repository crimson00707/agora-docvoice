import { copyFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const out = 'example/dist/docvoice';
mkdirSync(out, { recursive: true });
copyFileSync(
  fileURLToPath(import.meta.resolve('agora-rtc-sdk-ng')),
  out + '/rtc.js',
);
const result = await Bun.build({
  entrypoints: ['server/captions.mts'],
  target: 'browser',
  format: 'iife',
  minify: true,
  outdir: out,
  define: { 'process.env.NODE_ENV': '"production"' },
});
if (!result.success) throw new AggregateError(result.logs);
