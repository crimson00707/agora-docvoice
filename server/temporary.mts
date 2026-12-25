import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { serve } from 'bun';
import relay from './relay.mts';

// Local demo only. Never forward the UI, credentials endpoint, or text service.
export async function temporaryOrigin(
  hosts: string,
  signal: AbortSignal,
  onLost: () => void,
  receive = relay.fetch,
) {
  signal.throwIfAborted();
  const listener = serve({
    ...relay,
    fetch: receive,
    port: 0,
    maxRequestBodySize: 64 * 1024,
  });
  const child = spawn(
    '/usr/bin/ssh',
    [
      '-F',
      '/dev/null',
      '-T',
      '-o',
      'BatchMode=yes',
      '-o',
      'StrictHostKeyChecking=yes',
      '-o',
      `UserKnownHostsFile=${hosts}`,
      '-o',
      'HostKeyAlgorithms=ssh-ed25519',
      '-o',
      'IdentityAgent=none',
      '-o',
      'IdentitiesOnly=yes',
      '-o',
      'IdentityFile=none',
      '-o',
      'ConnectTimeout=8',
      '-o',
      'ServerAliveInterval=10',
      '-o',
      'ServerAliveCountMax=2',
      '-o',
      'ExitOnForwardFailure=yes',
      '-R',
      `80:127.0.0.1:${listener.port}`,
      'nokey@localhost.run',
    ],
    { env: { PATH: '/usr/bin:/bin' }, stdio: ['ignore', 'pipe', 'ignore'] },
  );
  const lines = createInterface({ input: child.stdout });
  const close = () => {
    clearTimeout(timeout);
    process.off('exit', close);
    child.kill();
    void listener.stop(true);
  };
  const timeout = setTimeout(close, 12000);
  process.once('exit', close);
  signal.addEventListener('abort', close, { once: true });
  return new Promise<string>((resolve, reject) => {
    let active = '';
    function ended() {
      if (signal.aborted) return;
      if (active) onLost();
      else reject(new Error('Temporary callback unavailable'));
    }
    child.once('error', ended);
    child.once('exit', ended);
    lines.on('line', (line) => {
      const origin = line.match(
        /tunneled with tls termination, (https:\/\/[a-z0-9]+\.(?:app\.)?lhr\.life)\s*$/,
      )?.[1];
      if (!origin || signal.aborted) return;
      if (active && active !== origin) {
        onLost();
        return;
      }
      clearTimeout(timeout);
      active = origin;
      resolve(origin);
    });
    signal.addEventListener('abort', () => reject(new Error('Call ended')), {
      once: true,
    });
  });
}
