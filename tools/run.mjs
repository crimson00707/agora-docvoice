import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { parseEnv } from 'node:util';
import { ensureWeights, modelID } from './weights.mjs';
import { inference } from './inference.mjs';

const controller = new AbortController();
const { signal } = controller;
const children = new Set();
function stop() {
  controller.abort();
  for (const child of children) child.kill();
}
process.on('SIGTERM', stop);
process.on('SIGINT', stop);
const mode = process.argv[2];
function run(args, env, executable = 'bun') {
  signal.throwIfAborted();
  const child = spawn(executable, args, { stdio: 'inherit', env });
  children.add(child);
  return once(child, 'exit')
    .then(([code]) => {
      if (!signal.aborted && code !== 0)
        throw Error(args[0] + ' stopped unexpectedly');
    })
    .finally(() => children.delete(child));
}
let local;
try {
  const file = process.env.DOCVOICE_ENV || join(homedir(), '.docvoice.env');
  const env = {
    ...(process.env.DOCVOICE_ENV || existsSync(file)
      ? parseEnv(readFileSync(file, 'utf8'))
      : {}),
    ...process.env,
  };
  if (!env.DOCVOICE_MODEL_URL) {
    if (
      env.DOCVOICE_MODEL_KEY ||
      (env.DOCVOICE_MODEL && env.DOCVOICE_MODEL !== modelID)
    )
      throw Error('Set DOCVOICE_MODEL_URL for your external provider.');
    const path = await ensureWeights(env, signal);
    signal.throwIfAborted();
    console.log('Loading local Qwen3-4B-Instruct-2507 Q4_K_M…');
    local = await inference(path, signal);
    env.DOCVOICE_MODEL_URL = local.url;
    env.DOCVOICE_MODEL = modelID;
  } else
    console.log(
      'Using the configured model endpoint. Skipping local inference.',
    );
  if (mode === 'dev') {
    const uiPort = Number(env.DOCVOICE_DEMO_PORT || 3210);
    const apiPort = Number(env.DOCVOICE_PORT || 8892);
    env.DOCVOICE_UI_ORIGIN = 'http://127.0.0.1:' + uiPort;
    await Promise.race([
      run(['server/local.mts'], env),
      run(
        [
          'node_modules/vite/bin/vite.js',
          'example',
          '--host',
          '127.0.0.1',
          '--port',
          String(uiPort),
          '--strictPort',
        ],
        { ...process.env, VITE_DOCVOICE_API: 'http://127.0.0.1:' + apiPort },
        process.execPath,
      ),
    ]);
  } else if (mode === 'server') await run(['server/local.mts'], env);
  else if (mode === 'verify') await run(['server/verify-english.mts'], env);
  else if (mode === 'replay')
    await run(['tools/replay.mts', ...process.argv.slice(3)], env);
  else throw Error('Unknown launch mode');
} catch (error) {
  if (!signal.aborted) {
    console.error(error.message);
    process.exitCode = 1;
  }
} finally {
  stop();
  await local?.close();
}
