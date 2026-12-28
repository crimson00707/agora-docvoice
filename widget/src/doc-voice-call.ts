type Track = { close(): void; setMuted(muted: boolean): Promise<void> };
type Remote = { uid: number | string; audioTrack?: { play(): void } };
type Client = {
  join(
    app: string,
    channel: string,
    token: string,
    uid: number,
  ): Promise<unknown>;
  publish(track: Track): Promise<void>;
  subscribe(user: Remote, type: 'audio'): Promise<void>;
  on(
    event: 'user-published' | 'user-left',
    cb: (user: Remote, type: string) => void,
  ): void;
  leave(): Promise<void>;
};
type SDK = {
  createClient(config: { mode: 'rtc'; codec: 'vp8' }): Client;
  createMicrophoneAudioTrack(settings: Record<string, unknown>): Promise<Track>;
  setLogLevel(level: number): void;
};
type Event = {
  original?: string;
  phase: 'pending' | 'complete' | 'interrupted' | 'failed';
  id: string;
  question: string;
  answer: string;
  sources?: { title: string; url: string }[];
  source?: { title: string; url: string };
};
let loading: Promise<SDK> | undefined;
function sdk(docVoiceService: string) {
  loading ??= new Promise<SDK>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${docVoiceService}/rtc.js`;
    script.onload = () =>
      resolve((window as unknown as { AgoraRTC: SDK }).AgoraRTC);
    script.onerror = () => {
      loading = undefined;
      reject(new Error('RTC failed to load'));
    };
    document.head.append(script);
  });
  return loading;
}

type VoiceOptions = {
  deviceId?: string;
  apiUrl?: string;
  pagePath?: string;
  caption?: (
    state: string,
    text: string,
    spoken?: { turn: number; text: string; status: number },
  ) => void;
};
type Captions = (
  client: Client,
  info: unknown,
  show: NonNullable<VoiceOptions['caption']>,
  signal: AbortSignal,
) => Promise<void>;
let captions: Promise<Captions> | undefined;
function loadCaptions(docVoiceService: string) {
  captions ??= new Promise<Captions>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${docVoiceService}/captions.js`;
    script.onload = () =>
      resolve(
        (window as unknown as { docVoiceCaptions: Captions }).docVoiceCaptions,
      );
    script.onerror = () => {
      captions = undefined;
      reject(new Error('Captions failed to load'));
    };
    document.head.append(script);
  });
  return captions;
}

export function voiceCall(
  session: string,
  status: (text: string) => void,
  receive: (events: Event[]) => void,
  ended: (reason: string) => void,
  connected: (setMuted: (value: boolean) => Promise<void>) => void,
  options: VoiceOptions = {},
) {
  const docVoiceService = options.apiUrl ?? '/docvoice';
  let pollMs = 200;
  let id = '',
    closed = false,
    client: Client | undefined,
    mic: Track | undefined;
  const subtitle = new AbortController();
  let timer: number | undefined;
  let connection: number | undefined;
  let remoteGone: number | undefined;
  let recovering = false;
  let failedPolls = 0;
  const reconnecting = 'Reconnecting… Please pause.';

  const setup = window.setTimeout(
    () =>
      void finish('Connection timed out. Check your network and permissions.'),
    60000,
  );
  const timeout = window.setTimeout(
    () => void finish('Call timed out. Please call again.'),
    595000,
  );
  async function post(action: string, body: object = { id }) {
    const res = await fetch(`${docVoiceService}/voice/${action}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: action === 'stop',
      signal: AbortSignal.timeout(action === 'start' ? 25000 : 8000),
    });
    const data = await res.json();
    if (!res.ok)
      throw new ServiceError(
        data.error || 'Voice service unavailable. Please retry.',
      );
    return data;
  }
  async function finish(reason = '') {
    if (closed) return;
    closed = true;
    subtitle.abort();
    window.removeEventListener('pagehide', leave);
    clearTimeout(timer);
    clearTimeout(connection);
    clearTimeout(timeout);
    clearTimeout(remoteGone);
    clearTimeout(setup);
    mic?.close();
    void client?.leave().catch(() => {});
    if (id) {
      status('Ending call…');
      try {
        receive((await post('stop')).events);
      } catch {
        reason ||= 'Mic off. Agent disconnect unconfirmed.';
      }
    }
    ended(reason);
  }
  const leave = () => void finish();
  window.addEventListener('pagehide', leave);
  async function poll() {
    try {
      const data = await post('events');
      if (closed) return;
      failedPolls = 0;
      if (data.recovering && !recovering) {
        recovering = true;
        status(reconnecting);
        options.caption?.(reconnecting, '');
      }
      receive(data.events);
      timer = window.setTimeout(poll, pollMs);
    } catch (e) {
      if (closed) return;
      if (!(e instanceof ServiceError) && ++failedPolls <= 3) {
        timer = window.setTimeout(poll, 400 * failedPolls);
        return;
      }
      void finish(e instanceof ServiceError ? e.message : 'Disconnected.');
    }
  }
  async function run() {
    let failure = 'Voice service unavailable.';
    try {
      status('Preparing call…');
      const info = await post('prepare', {
        session,
        locale: 'en',
        page: options.pagePath ?? location.pathname,
      });
      id = info.id;
      if (info.pollMs === 1200) pollMs = info.pollMs;
      if (closed) {
        await post('stop');
        return;
      }
      const rtc = await sdk(docVoiceService);
      if (closed) return;
      rtc.setLogLevel(3);
      status('Allow microphone access…');
      failure = 'Check microphone permissions and input device.';
      mic = await rtc.createMicrophoneAudioTrack({
        microphoneId: options.deviceId || undefined,
        AEC: true,
        ANS: true,
        AGC: false,
        encoderConfig: 'speech_standard',
      });
      if (closed) {
        mic.close();
        return;
      }
      failure = 'RTC connection failed.';
      status('Joining RTC…');
      const room = rtc.createClient({ mode: 'rtc', codec: 'vp8' });
      client = room;
      room.on('user-left', (user) => {
        if (closed || String(user.uid) !== String(info.agentUid)) return;
        if (!info.temporary) {
          void finish('Agent disconnected.');
          return;
        }
        recovering = true;
        status(reconnecting);
        options.caption?.(reconnecting, '');
        clearTimeout(remoteGone);
        remoteGone = window.setTimeout(
          () => void finish('Reconnect failed. Continue by typing.'),
          30000,
        );
      });
      room.on('user-published', async (user, type) => {
        if (
          closed ||
          type !== 'audio' ||
          String(user.uid) !== String(info.agentUid)
        )
          return;
        try {
          await room.subscribe(user, 'audio');
          if (closed) return;
          if (!user.audioTrack || !mic) throw new Error('no audio');
          user.audioTrack.play();
          clearTimeout(remoteGone);
          if (recovering)
            options.caption?.('Reconnected. Repeat your last question.', '');
          recovering = false;
          clearTimeout(setup);
          const track = mic;
          connected((value) => track.setMuted(value));
          clearTimeout(connection);
          status('Live · Interrupt anytime');
        } catch {
          void finish('Cannot play audio.');
        }
      });
      await room.join(info.appId, info.channel, info.token, info.uid);
      if (closed) {
        await room.leave();
        return;
      }
      const show = options.caption;
      if (show) {
        void loadCaptions(docVoiceService)
          .then(async (init) => {
            if (!closed)
              await init(
                room,
                info,
                (state, text, spoken) => {
                  if (!recovering && !closed) show(state, text, spoken);
                },
                subtitle.signal,
              );
          })
          .catch(() => {
            if (!closed) show('Live captions unavailable', '');
          });
      }
      await room.publish(mic);
      if (closed) return;
      status(
        info.temporary ? 'Connecting temporary callback…' : 'Connecting agent…',
      );
      failure = 'Agent unavailable.';
      connection = window.setTimeout(
        () => void finish('No agent audio received.'),
        30000,
      );
      await post('start');
      if (!closed) void poll();
    } catch (e) {
      void finish(e instanceof ServiceError ? e.message : failure);
    }
  }
  void run();
  return leave;
}
class ServiceError extends Error {}
