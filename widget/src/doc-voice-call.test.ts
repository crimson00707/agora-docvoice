import { afterEach, expect, it, vi } from 'vitest';
import { voiceCall } from './doc-voice-call';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
it('revokes the pending call if the panel closes while prepare is in flight', async () => {
  let resolve!: (value: Response) => void;
  const fetcher = vi
    .fn()
    .mockImplementationOnce(
      () =>
        new Promise<Response>((done) => {
          resolve = done;
        }),
    )
    .mockResolvedValue(new Response('{"events":[]}'));
  vi.stubGlobal('fetch', fetcher);
  const ended = vi.fn();
  const leave = voiceCall(
    crypto.randomUUID(),
    vi.fn(),
    vi.fn(),
    ended,
    vi.fn(),
  );
  leave();
  leave();
  resolve(new Response('{"id":"temporary"}'));
  await vi.waitFor(() => expect(fetcher).toHaveBeenCalledTimes(2));
  expect(fetcher.mock.calls[1][0]).toMatch(/voice\/stop$/);
  expect(ended).toHaveBeenCalledTimes(1);
});
it('releases the server reservation after microphone denial without joining RTC', async () => {
  const fetcher = vi
    .fn()
    .mockResolvedValueOnce(new Response('{"id":"temporary"}'))
    .mockResolvedValueOnce(new Response('{"events":[]}'));
  vi.stubGlobal('fetch', fetcher);
  const createClient = vi.fn();
  vi.stubGlobal('AgoraRTC', {
    createClient,
    setLogLevel: vi.fn(),
    createMicrophoneAudioTrack: vi.fn().mockRejectedValue(new Error('denied')),
  });
  vi.spyOn(document.head, 'append').mockImplementation((script) => {
    (script as HTMLScriptElement).dispatchEvent(new Event('load'));
  });
  const ended = vi.fn();
  voiceCall(crypto.randomUUID(), vi.fn(), vi.fn(), ended, vi.fn());
  await vi.waitFor(() =>
    expect(ended).toHaveBeenCalledWith(expect.stringMatching(/microphone/i)),
  );
  expect(createClient).not.toHaveBeenCalled();
  expect(fetcher.mock.calls[1][0]).toMatch(/voice\/stop$/);
});
