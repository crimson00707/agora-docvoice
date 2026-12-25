import {
  AgoraVoiceAI,
  AgoraVoiceAIEvents,
  TranscriptHelperMode,
} from 'agora-agent-client-toolkit';
import type { IAgoraRTCClient } from 'agora-rtc-sdk-ng';
import AgoraRTM from 'agora-rtm';

async function captions(
  room: IAgoraRTCClient,
  info: {
    appId: string;
    uid: number;
    token: string;
    channel: string;
  },
  show: (
    state: string,
    text: string,
    spoken?: { turn: number; text: string; status: number },
  ) => void,
  signal: AbortSignal,
) {
  const rtm = new AgoraRTM.RTM(info.appId, String(info.uid));
  let ai: AgoraVoiceAI | undefined;
  let state = 'Listening',
    text = '';
  const cleanup = () => {
    if (ai) {
      ai.unsubscribe();
      ai.destroy();
      ai = undefined;
    }
    void rtm.logout().catch(() => {});
  };
  signal.addEventListener('abort', cleanup, { once: true });
  try {
    await rtm.login({ token: info.token });
    signal.throwIfAborted();
    await rtm.subscribe(info.channel);
    signal.throwIfAborted();
    ai = await AgoraVoiceAI.init({
      rtcEngine: room,
      rtmEngine: rtm,
      renderMode: TranscriptHelperMode.AUTO,
      enableLog: false,
    });
    signal.throwIfAborted();
    ai.on(AgoraVoiceAIEvents.TRANSCRIPT_UPDATED, (items) => {
      const last = items.at(-1);
      if (!last || signal.aborted) return;
      const user = ['0', String(info.uid)].includes(String(last.uid));
      if (!user) {
        text = '';
        show(state, text, {
          turn: last.turn_id,
          text: last.text,
          status: last.status,
        });
        return;
      }
      text = last.text ? `${'You'} · ${last.text}` : '';
      show(state, text);
    });
    ai.on(AgoraVoiceAIEvents.AGENT_STATE_CHANGED, (_, e) => {
      if (signal.aborted) return;
      state = e.state;
      if (['listening', 'idle', 'silent'].includes(e.state)) text = '';
      show(state, text);
    });
    ai.subscribeMessage(info.channel);
    show(state, text);
  } catch (e) {
    signal.removeEventListener('abort', cleanup);
    cleanup();
    throw e;
  }
}
Object.assign(window, { docVoiceCaptions: captions });
