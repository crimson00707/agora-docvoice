import { createHash, randomUUID } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { mkdir, rm, rename, stat } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

export const modelID = 'qwen3-4b-instruct-2507';
const file = 'Qwen3-4B-Instruct-2507-Q4_K_M.gguf';
export const weights = {
  file,
  bytes: 2497281120,
  sha256: '3605803b982cb64aead44f6c1b2ae36e3acdb41d8e46c8a94c6533bc4c67e597',
  urls: [
    'https://huggingface.co/unsloth/Qwen3-4B-Instruct-2507-GGUF/resolve/a06e946bb6b655725eafa393f4a9745d460374c9/' +
      file,
    'https://modelscope.cn/models/unsloth/Qwen3-4B-Instruct-2507-GGUF/resolve/master/' +
      file,
  ],
};
export async function verified(path, spec) {
  try {
    if ((await stat(path)).size !== spec.bytes) return false;
    const hash = createHash('sha256');
    for await (const part of createReadStream(path)) hash.update(part);
    return hash.digest('hex') === spec.sha256;
  } catch (e) {
    if (e.code === 'ENOENT') return false;
    throw e;
  }
}
async function download(url, path, signal) {
  const child = spawn(
    'curl',
    [
      '-q',
      '--proto',
      '=https',
      '--proto-redir',
      '=https',
      '--fail',
      '--location',
      '--progress-bar',
      '--connect-timeout',
      '12',
      '--speed-time',
      '60',
      '--speed-limit',
      '1024',
      '--output',
      path,
      url,
    ],
    { stdio: 'inherit' },
  );
  const stop = () => child.kill();
  signal.addEventListener('abort', stop, { once: true });
  try {
    const [code] = await once(child, 'close');
    if (code !== 0) throw Error('curl exited with ' + code);
  } finally {
    signal.removeEventListener('abort', stop);
  }
}
export async function ensureWeights(
  env,
  signal,
  spec = weights,
  fetchFile = download,
) {
  const folder = join(
    env.XDG_CACHE_HOME || join(homedir(), '.cache'),
    'agora-docvoice',
  );
  const target = env.DOCVOICE_GGUF_PATH || join(folder, spec.file);
  if (await verified(target, spec)) return target;
  if (env.DOCVOICE_GGUF_PATH)
    throw Error('DOCVOICE_GGUF_PATH must point to the verified ' + spec.file);
  await mkdir(folder, { recursive: true, mode: 0o700 });
  const tmp = target + '.' + randomUUID() + '.part';
  try {
    for (const url of spec.urls) {
      signal.throwIfAborted();
      try {
        console.log(
          'Downloading ' +
            spec.file +
            ' from ' +
            new URL(url).hostname +
            ' (' +
            spec.bytes +
            ' bytes)',
        );
        await fetchFile(url, tmp, signal);
        if (!(await verified(tmp, spec)))
          throw Error('Incomplete or mismatched model file');
        signal.throwIfAborted();
        await rename(tmp, target);
        return target;
      } catch (e) {
        signal.throwIfAborted();
        console.warn(e.message);
      }
    }
    throw Error(
      'Cannot download the model. Check curl and network access, or set DOCVOICE_GGUF_PATH or DOCVOICE_MODEL_URL. See README.md.',
    );
  } finally {
    await rm(tmp, { force: true });
  }
}
