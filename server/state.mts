import {
  createCipheriv,
  createDecipheriv,
  createHmac,
  randomBytes,
} from 'node:crypto';
import { get, put, BlobPreconditionFailedError } from '@vercel/blob';
import type { Session, VoiceEvent } from './calls.mts';

export type ActiveCall = {
  id: string;
  session: string;
  key: string;
  uid: number;
  agentUid: number;
  channel: string;
  expires: number;
  starting?: boolean;
  agentId?: string;
  events: VoiceEvent[];
};
type Conversation = Omit<Session, 'cancel'> & {
  generation?: string;
  deadline?: number;
  turn?: number | string;
};
export type State = {
  sessions: Record<string, Conversation>;
  call?: ActiveCall;
  limits?: { minute: number; messages: number; calls: number };
};
export type Storage = {
  read: (path: string) => Promise<{ data: Buffer; etag: string } | null>;
  write: (path: string, data: Buffer, etag?: string) => Promise<boolean>;
};
// Vercel's runtime can add W/ to the quoted Blob revision on download.
// Conditional writes expect the original quoted revision, including quotes.
export function blobRevision(value: string) {
  if (!value) throw Error('Missing Blob revision');
  return value.replace(/^W\/(?="[a-f0-9]{32}"$)/i, '');
}

export const privateBlob: Storage = {
  async read(path) {
    const result = await get(path, {
      access: 'private',
      useCache: false,
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });
    if (!result) return null;
    if (!result.stream) throw Error('Missing state');
    return {
      data: Buffer.from(await new Response(result.stream).arrayBuffer()),
      etag: blobRevision(result.blob.etag),
    };
  },
  async write(path, data, etag) {
    try {
      await put(path, data, {
        access: 'private',
        token: process.env.BLOB_READ_WRITE_TOKEN,
        addRandomSuffix: false,
        allowOverwrite: !!etag,
        ifMatch: etag,
        ttlDays: 1,
        contentType: 'application/octet-stream',
      });
      return true;
    } catch (e) {
      if (e instanceof BlobPreconditionFailedError) return false;
      // A simultaneous first write may have created the file.
      if (!etag && (await this.read(path))) return false;
      throw e;
    }
  },
};

// One bounded, encrypted record for a small trial. No external side effects in
// update callbacks: a competing provider callback may cause them to run again.
export function store(storage: Storage, secret: string) {
  if (secret.length < 32) throw Error('Missing server secret');
  const derive = (purpose: string) =>
    createHmac('sha256', secret).update(purpose).digest();
  const key = derive('docvoice-state-v1');
  const path = 'docvoice/' + derive('preview-path').toString('hex') + '.bin';
  async function load() {
    const raw = await storage.read(path);
    let state: State = { sessions: {} };
    if (raw) {
      const { data } = raw;
      const decipher = createDecipheriv(
        'aes-256-gcm',
        key,
        data.subarray(0, 12),
      );
      decipher.setAuthTag(data.subarray(12, 28));
      state = JSON.parse(
        Buffer.concat([
          decipher.update(data.subarray(28)),
          decipher.final(),
        ]).toString(),
      );
    }
    const now = Date.now();
    if (state.call && state.call.expires <= now) delete state.call;
    for (const [id, s] of Object.entries(state.sessions)) {
      if (s.expires <= now) delete state.sessions[id];
      else if (s.deadline && s.deadline <= now) {
        delete s.generation;
        delete s.deadline;
        delete s.turn;
      }
    }
    return { state, etag: raw?.etag };
  }
  return {
    read: async () => (await load()).state,
    async update<T>(change: (s: State) => T) {
      for (let attempt = 0; attempt < 5; attempt++) {
        const { state, etag } = await load();
        const result = change(state);
        const iv = randomBytes(12);
        const cipher = createCipheriv('aes-256-gcm', key, iv);
        const body = Buffer.concat([
          cipher.update(JSON.stringify(state)),
          cipher.final(),
        ]);
        if (body.length > 4 * 1024 * 1024)
          throw Error('Preview capacity exceeded');
        if (
          await storage.write(
            path,
            Buffer.concat([iv, cipher.getAuthTag(), body]),
            etag,
          )
        )
          return result;
      }
      throw Error('Concurrent state update');
    },
  };
}
