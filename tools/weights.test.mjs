import assert from 'node:assert/strict';
import { mkdtemp, writeFile, readFile, rm, readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { test } from 'node:test';
import { ensureWeights } from './weights.mjs';

const spec = {
  file: 'test.gguf',
  bytes: 3,
  sha256: 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
  urls: ['https://first.invalid', 'https://second.invalid'],
};
test('fallback, verified cache reuse, corrupt file repair and explicit path', async (t) => {
  const folder = await mkdtemp(join(tmpdir(), 'docvoice-'));
  t.after(() => rm(folder, { recursive: true, force: true }));
  const env = { XDG_CACHE_HOME: folder };
  const signal = new AbortController().signal;
  let attempts = 0;
  const get = () =>
    ensureWeights(env, signal, spec, async (url, path) => {
      attempts++;
      await writeFile(path, url.includes('first') ? 'bad' : 'abc');
    });
  const path = await get();
  assert.equal(attempts, 2);
  assert.equal(await readFile(path, 'utf8'), 'abc');
  assert.equal(await get(), path);
  assert.equal(attempts, 2);
  await writeFile(path, 'bad');
  await assert.rejects(
    ensureWeights({ ...env, DOCVOICE_GGUF_PATH: path }, signal, spec, () =>
      assert.fail(),
    ),
    /verified/,
  );
  assert.equal(await get(), path);
  assert.equal(attempts, 4);
  await rm(path);
  await assert.rejects(
    ensureWeights(env, signal, spec, async (_url, temp) =>
      writeFile(temp, 'xyz'),
    ),
    /Cannot download/,
  );
  assert.deepEqual(await readdir(dirname(path)), []);
});
