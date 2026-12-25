import { useEffect, useRef, useState } from 'react';

type Settings = {
  deviceId: string;
  setDeviceId: (id: string) => void;
  testing: boolean;
  setTesting: (active: boolean) => void;
};

export function VoiceSettings({
  deviceId,
  setDeviceId,
  testing,
  setTesting,
}: Settings) {
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [audio, setAudio] = useState('');
  const [message, setMessage] = useState('');
  const [expanded, setExpanded] = useState(false);
  const controller = useRef<AbortController | null>(null);
  const stop = useRef<() => void>(() => {});
  const player = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    if (!expanded) return;
    const media = navigator.mediaDevices;
    let current = true;
    const refresh = () =>
      void media
        ?.enumerateDevices?.()
        .then((list) => {
          if (current)
            setDevices(list.filter((item) => item.kind === 'audioinput'));
        })
        .catch(() => {});
    refresh();
    media?.addEventListener?.('devicechange', refresh);
    return () => {
      current = false;
      media?.removeEventListener?.('devicechange', refresh);
    };
  }, [expanded]);
  useEffect(
    () => () => {
      controller.current?.abort();
    },
    [],
  );
  useEffect(
    () => () => {
      if (audio) URL.revokeObjectURL(audio);
    },
    [audio],
  );
  function reset() {
    controller.current?.abort();
    controller.current = null;
    setAudio('');
    setTesting(false);
    setMessage('');
  }
  async function record() {
    reset();
    const task = new AbortController();
    controller.current = task;
    const { signal } = task;
    setTesting(true);
    setMessage('Waiting for microphone permission…');
    let stream: MediaStream | undefined;
    const release = () =>
      stream?.getTracks().forEach((t) => {
        t.stop();
      });
    stop.current = reset;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          deviceId: deviceId ? { exact: deviceId } : undefined,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: false,
        },
      });
      if (signal.aborted) {
        release();
        return;
      }
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      const finish = () => {
        if (recorder.state !== 'inactive') recorder.stop();
        release();
      };
      const timer = window.setTimeout(finish, 8000);
      signal.addEventListener(
        'abort',
        () => {
          clearTimeout(timer);
          finish();
        },
        { once: true },
      );
      recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      recorder.onstop = () => {
        clearTimeout(timer);
        release();
        if (signal.aborted) return;
        setTesting(false);
        if (!chunks.length) {
          setMessage('No audio detected. Check your input.');
          return;
        }
        setAudio(
          URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType })),
        );
        setMessage('Microphone off. Play your recording.');
      };
      recorder.onerror = () => {
        reset();
        setMessage('Recording failed.');
      };
      stop.current = finish;
      recorder.start();
      setMessage('Try saying “How do I generate a Token?”');
      void navigator.mediaDevices
        .enumerateDevices()
        .then((list) => {
          if (!signal.aborted)
            setDevices(list.filter((d) => d.kind === 'audioinput'));
        })
        .catch(() => {});
    } catch {
      release();
      if (signal.aborted) return;
      reset();
      setMessage('Check microphone permissions and device.');
    }
  }
  return (
    <details
      className="mx-4 shrink-0 text-xs"
      onToggle={(event) => {
        const open = event.currentTarget.open;
        setExpanded(open);
        if (!open) reset();
      }}
    >
      <summary className="cursor-pointer py-2 text-muted-foreground">
        {'Audio settings · '}
        {'Nova-3 English'}
      </summary>
      <div className="grid max-h-48 gap-2 overflow-auto rounded-xl bg-muted p-3">
        <select
          aria-label={'Microphone'}
          className="w-full min-w-0 rounded-md bg-background p-2"
          disabled={testing}
          value={deviceId}
          onChange={(e) => {
            reset();
            setDeviceId(e.target.value);
          }}
        >
          <option value="">{'Default microphone'}</option>
          {devices
            .filter((d) => d.deviceId && d.deviceId !== 'default')
            .map((d, i) => (
              <option key={d.deviceId} value={d.deviceId}>
                {d.label || `${'Mic'} ${i + 1}`}
              </option>
            ))}
        </select>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="text-blue-600 dark:text-blue-300"
            onClick={() => (testing ? stop.current() : void record())}
          >
            {testing ? 'Stop test' : 'Test for 8 s'}
          </button>
          <span>{'Local playback only'}</span>
          {audio && (
            <button type="button" onClick={reset}>
              {'Clear'}
            </button>
          )}
        </div>
        {message && <p role="status">{message}</p>}
        {audio && (
          <audio
            aria-label={'Play recording'}
            ref={player}
            controls
            src={audio}
            className="h-9 w-full"
          >
            <track kind="captions" />
          </audio>
        )}
      </div>
    </details>
  );
}
