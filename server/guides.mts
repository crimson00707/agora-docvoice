import { knowledge } from './knowledge.mts';
import { routes } from './routes.mts';
import type { Source } from './retrieval.mts';
function loadPage(path: string) {
  return knowledge.pages[path];
}
export function guide(query: string, question = query): Source | undefined {
  const path = routes.find(([re]) => re.test(query))?.[1];
  if (!path) return;
  const raw = loadPage(path);
  if (!raw) return;
  const title = raw.match(/^title:\s*(.*)$/m)?.[1]?.replace(/^["']|["']$/g, '');
  if (!title) return;
  const description = raw
    .match(/^description:\s*(.*)$/m)?.[1]
    ?.replace(/^["']|["']$/g, '');
  const platform = question
    .match(
      /\b(web|ios|android|macos|windows|electron|flutter|react-native|unity|unreal)\b/i,
    )?.[1]
    .toLowerCase();
  const scoped = platform && raw.includes('<PlatformStructured platform=');
  if (scoped && !raw.includes(`platform="${platform}"`)) return;
  // Do not combine changes from different releases with a single date.
  const input =
    path.endsWith('/release-notes') &&
    /one dated|latest|most recent/i.test(question)
      ? raw.split('</Accordion>')[0]
      : raw;
  const lines = input
    .replace(/<Accordion title="([^"]+)"[^>]*>/g, '$1')
    .replace(
      /<PlatformStructured platform="([^"]+)"[^>]*>([\s\S]*?)<\/PlatformStructured>/g,
      (_all, p, content) => (platform === p ? content : ''),
    )
    .replace(/^---[\s\S]*?\n---/, '')
    .replace(
      /\{\/\*[\s\S]*?\*\/\}|<!--[\s\S]*?-->|~~~[\s\S]*?~~~|\x60{3}[\s\S]*?\x60{3}/g,
      '',
    )
    .replace(/!\[[^\]]*\]\([^)]+\)|<[^>]+>/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*\x60]/g, '')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 14 && !/^https?:|^:::|^import |^[{}]/.test(l));
  const terms = [
    ...new Set(question.toLowerCase().match(/[a-z_]{4,}/g)),
  ].filter(
    (t) =>
      ![
        'what',
        'which',
        'that',
        'this',
        'should',
        'with',
        'from',
        'does',
        'about',
        'your',
        'agora',
      ].includes(t),
  );
  const score = (l: string) =>
    terms.reduce((n, t) => n + Number(l.toLowerCase().includes(t)), 0);
  const focus = [...lines].sort((a, b) => score(b) - score(a)).slice(0, 5);
  const excerpt = [
    ...new Set([
      description,
      ...lines.slice(0, 2),
      ...lines.filter(
        (l) =>
          (path.endsWith('cloud-recording/reference/pricing') &&
            /only charges for|usage duration|divides them by|multiplies the service/i.test(
              l,
            )) ||
          (path.endsWith('cloud-recording/rest-quickstart') &&
            /recording ID|Before starting a cloud recording/i.test(l)) ||
          (path.endsWith('audio-setup') &&
            /aiserver|before joining.*loadAudioSettings|toolkit APIs apply|AI echo cancellation plug-in/i.test(
              l,
            )) ||
          (path.endsWith('interrupt-agent') &&
            /Only the phrases in keywords/i.test(l)) ||
          (scoped &&
            /renewToken|onTokenPrivilegeWillExpire|token-privilege-will-expire/i.test(
              l,
            )) ||
          (/certificate/i.test(question) && /server-side secret/i.test(l)),
      ),
      ...lines
        .filter(
          (l) =>
            (path.endsWith('/python') &&
              /create_session\(|start\(\)|stop\(\)/i.test(l)) ||
            (path.endsWith('/custom-llm') &&
              /automatic speech recognition|transcribe user|OpenAI API protocol/i.test(
                l,
              )) ||
            (path.endsWith('/screen-sharing') &&
              /startScreenCapture|updateChannelMediaOptions|createScreenVideoTrack|ReplayKit|Broadcast Upload Extension|publishScreenCaptureVideo|publish the screen/i.test(
                l,
              )) ||
            (path.endsWith('/volume-control-and-mute') &&
              /setMuted|setEnabled/i.test(l)) ||
            (path.endsWith('/pre-call-tests') &&
              /createClient|uplinkClient|downlinkClient|network-quality/i.test(
                l,
              )) ||
            (path.endsWith('migration-guide') && /subnet mask/i.test(l)) ||
            (path.endsWith('/geofencing') &&
              /areaCode|restricted media zones|specified zone/i.test(l)),
        )
        .slice(0, 9),
      ...focus,
      ...lines,
    ]),
  ]
    .filter(Boolean)
    .join('\n')
    .slice(0, 3200);
  return {
    title: scoped ? `${title} (${platform})` : title,
    url: `https://docs.agora.io/en/${path.replace(/\/index$/, '')}${scoped ? `?platform=${platform}` : ''}`,
    excerpt,
  };
}
