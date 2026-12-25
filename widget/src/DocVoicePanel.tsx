import {
  ArrowUpIcon,
  AudioLinesIcon,
  BookOpenIcon,
  CornerDownRightIcon,
  ExternalLinkIcon,
  MapPinIcon,
  Maximize2Icon,
  MicIcon,
  MicOffIcon,
  Minimize2Icon,
  PhoneIcon,
  PhoneOffIcon,
  PlusIcon,
  SparklesIcon,
  SquareIcon,
  XIcon,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from './button';
import type { DocVoiceProps } from '../index';
import { voiceCall } from './doc-voice-call';
import { VoiceSettings } from './VoiceSettings';

type Spoken = { turn: number; text: string; status: number };

function isLocal(url: string, path: string) {
  const target = new URL(url);
  return (
    target.pathname === path &&
    !!target.hash &&
    ['docs.agora.io'].includes(target.hostname)
  );
}
function scrollToField(url: string) {
  const { hash } = new URL(url);
  const id = decodeURIComponent(hash.slice(1));
  history.replaceState(
    history.state,
    '',
    location.pathname + location.search + hash,
  );
  window.dispatchEvent(new HashChangeEvent('hashchange'));
  let tries = 0;
  const timer = window.setInterval(() => {
    const el = document.getElementById(id);
    if ((!el || tries < 4) && ++tries < 30) return;
    clearInterval(timer);
    const selected = new URLSearchParams(location.search).get('s-highlight');
    if (!el || (location.hash !== hash && selected !== id.split('.').at(-1)))
      return;
    const field = el.offsetHeight ? el : (el.parentElement ?? el);
    field.scrollIntoView?.({ block: 'center', behavior: 'instant' });
    field.animate?.(
      [
        {
          backgroundColor: 'rgba(59,130,246,.24)',
          outline: '2px solid #60a5fa',
        },
        { backgroundColor: 'transparent', outline: '2px solid transparent' },
      ],
      { duration: 2400 },
    );
  }, 80);
}

function FlowText({
  text,
  active,
  log,
}: {
  text: string;
  active: boolean;
  log: { current: HTMLDivElement | null };
}) {
  const [count, setCount] = useState(0);
  const shown = useRef(0);
  useEffect(() => {
    if (!active || !text) return;
    const instant =
      text.length <= 30 ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const chunks =
      text.match(
        /[a-zA-Z_][\w.]*|-?\d+(?:\.\d+)?(?:\s*(?:ms|seconds|minutes|hours|days|%))?|\p{Script=Han}{1,4}|./gsu,
      ) ?? [];
    let n = instant
      ? text.length
      : Math.max(
          shown.current,
          text.match(/^.{1,38}?[。？！]/u)?.[0].length ?? 0,
        );
    shown.current = n;
    setCount(n);
    if (n >= text.length) return;
    let offset = 0;
    const steps = chunks.map((c) => (offset += c.length)).filter((k) => k > n);
    const timer = window.setInterval(
      () => {
        n = steps.shift() ?? text.length;
        shown.current = n;
        setCount(n);
        if (log.current) log.current.scrollTop = log.current.scrollHeight;
        if (n >= text.length) clearInterval(timer);
      },
      Math.min(38, Math.max(10, 850 / steps.length)),
    );
    return () => clearInterval(timer);
  }, [active, text, log]);
  return <>{active && text.length > 30 ? text.slice(0, count) : text}</>;
}

type Exchange = {
  suggestions?: string[];
  locate?: boolean;
  turnId?: number | string;
  original?: string;
  phase?: 'pending' | 'complete' | 'interrupted' | 'failed';
  id: string;
  question: string;
  answer: string;
  sources?: { title: string; url: string; preview?: string }[];
  source?: { title: string; url: string; preview?: string };
  error?: string;
};

function CallControls({
  mute,
  stop,
}: {
  mute: (value: boolean) => Promise<void>;
  stop: () => void;
}) {
  const [muted, setMuted] = useState(false);
  const [changing, setChanging] = useState(false);
  const [failed, setFailed] = useState(false);
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const timer = window.setInterval(
      () => setSeconds(Math.floor((Date.now() - start) / 1000)),
      1000,
    );
    return () => clearInterval(timer);
  }, []);
  const time = [Math.floor(seconds / 60), seconds % 60]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
  return (
    <div className="mx-4 flex items-center gap-2 rounded-2xl bg-muted px-3 py-3">
      <div className="mr-auto flex items-center gap-2 font-medium tabular-nums">
        <AudioLinesIcon
          className={
            muted ? 'size-5 text-muted-foreground' : 'size-5 text-emerald-600'
          }
        />
        {time}
      </div>
      <Button
        variant="outline"
        disabled={changing}
        onClick={async () => {
          setChanging(true);
          try {
            await mute(!muted);
            setMuted(!muted);
            setFailed(false);
          } catch {
            setFailed(true);
          } finally {
            setChanging(false);
          }
        }}
      >
        {muted ? <MicOffIcon /> : <MicIcon />}
        {failed ? 'Retry' : muted ? 'Unmute' : 'Mute'}
      </Button>
      <Button className="bg-red-600 text-white hover:bg-red-700" onClick={stop}>
        <PhoneOffIcon />
        {'Hang up'}
      </Button>
    </div>
  );
}
// Only a short-lived opaque id survives navigation within this tab.
function activeSession(current: string) {
  const sessionKey = 'docvoice.en.session.v1';
  const now = Date.now();
  let id = current;
  try {
    const saved = JSON.parse(sessionStorage.getItem(sessionKey) ?? 'null');
    if (
      !id &&
      saved?.expires > now &&
      typeof saved.id === 'string' &&
      /^[a-f0-9-]{36}$/i.test(saved.id)
    )
      id = saved.id;
    id ||= crypto.randomUUID();
    sessionStorage.setItem(
      sessionKey,
      JSON.stringify({ id, expires: now + 15 * 60 * 1000 }),
    );
  } catch {
    /* Storage may be unavailable in private browsing. */
  }
  return id || crypto.randomUUID();
}
export function DocVoicePanel({
  apiUrl = '/docvoice',
  pagePath,
  pageTitle,
  citationHref,
  onLocate,
}: DocVoiceProps = {}) {
  const docVoiceService = apiUrl.replace(/\/+$/, '');
  const path = pagePath ?? window.location.pathname;
  const samePage = (url: string) => isLocal(url, path);
  function reveal(url: string) {
    if (samePage(url) && !onLocate?.(url)) scrollToField(url);
  }
  function href(url: string) {
    const mapped = citationHref?.(url);
    if (!mapped) return url;
    const target = new URL(mapped, location.href);
    return ['http:', 'https:'].includes(target.protocol) ? target.href : url;
  }
  const [compact, setCompact] = useState(false);
  const [spoken, setSpoken] = useState<Spoken>();
  const located = useRef('');
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [turns, setTurns] = useState<Exchange[]>([]);
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState('');
  const [deviceId, setDeviceId] = useState('');
  const [testing, setTesting] = useState(false);

  const [live, setLive] = useState({ state: '', text: '' });
  const [calling, setCalling] = useState(false);
  const [notice, setNotice] = useState('');
  const [mute, setMute] = useState<((value: boolean) => Promise<void>) | null>(
    null,
  );
  const [selection, setSelection] = useState('');
  const hangup = useRef<(() => void) | null>(null);
  const session = useRef('');
  const pending = useRef<AbortController | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const latest = turns.at(-1);
  useEffect(() => {
    if (
      !latest?.locate ||
      !latest.source ||
      located.current === latest.id ||
      latest.phase === 'interrupted' ||
      !samePage(latest.source.url)
    )
      return;
    located.current = latest.id;
    reveal(latest.source.url);
    if (calling) setCompact(true);
  }, [latest, calling]);
  useEffect(() => () => pending.current?.abort(), []);
  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  // Keep the current response in view as tokens arrive.
  useEffect(() => {
    if (open && turns.length && log.current)
      log.current.scrollTop = log.current.scrollHeight;
  }, [turns, open]);

  useEffect(() => () => hangup.current?.(), []);
  function toggleVoice() {
    if (hangup.current) {
      hangup.current();
      return;
    }
    if (pending.current) return;
    session.current = activeSession(session.current);
    if (testing) return;
    setLive({ state: '', text: '' });
    setSpoken(undefined);
    setCalling(true);
    hangup.current = voiceCall(
      session.current,
      setNotice,
      (events) => {
        if (events.length)
          setTurns((list) => {
            const next = [...list];
            let changed = false;
            for (const e of events) {
              const i = next.findIndex((t) => t.id === e.id);
              if (i < 0) next.push(e);
              else if (
                next[i].phase !== e.phase ||
                next[i].answer !== e.answer ||
                next[i].source?.url !== e.source?.url
              )
                next[i] = e;
              else continue;
              changed = true;
            }
            return changed ? next : list;
          });
      },
      (reason) => {
        hangup.current = null;
        setCompact(false);
        setSpoken(undefined);
        setCalling(false);
        setMute(null);
        setNotice(reason || 'Call ended. Continue by typing.');
        input.current?.focus();
      },
      (toggle) => setMute(() => toggle),
      {
        deviceId,
        apiUrl: docVoiceService,
        pagePath: path,
        caption: (state, text, partial) => {
          setLive({ state, text });
          if (partial)
            setSpoken((prev) =>
              prev?.turn === partial.turn && prev.status === 2 ? prev : partial,
            );
          else if (text)
            setSpoken((prev) =>
              prev?.status === 0 ? { ...prev, status: 2 } : prev,
            );
          else if (/Reconnecting/.test(state)) setSpoken(undefined);
        },
      },
    );
  }
  function close() {
    hangup.current?.();
    setTesting(false);
    setOpen(false);
    setCompact(false);
    trigger.current?.focus();
  }

  async function ask(value: string) {
    const question = value.trim();
    if (!question || pending.current || (hangup.current && !mute)) return;
    setNotice('');
    setSelection('');
    const controller = new AbortController();
    pending.current = controller;
    session.current = activeSession(session.current);
    const id = crypto.randomUUID();
    const update = (patch: Partial<Exchange>) =>
      setTurns((list) =>
        list.map((t) => (t.id === id ? { ...t, ...patch } : t)),
      );
    setTurns((list) => [...list, { id, question, answer: '' }]);
    setBusy(true);
    setDraft('');
    input.current?.focus();
    try {
      const res = await fetch(`${docVoiceService}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          locale: 'en',
          page: path,
          session: session.current,
        }),
        signal: AbortSignal.any([
          controller.signal,
          AbortSignal.timeout(65000),
        ]),
      });
      if (!res.ok || !res.body) {
        update({
          error:
            res.status === 502
              ? (await res.json().catch(() => null))?.error ||
                'Search failed. Please try again.'
              : 'Please try again shortly.',
        });
        return;
      }
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = '';
      let answer = '';
      while (true) {
        const chunk = await reader.read();
        if (chunk.done) break;
        const lines = (buffer + chunk.value).split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) {
          const event = JSON.parse(line);
          if (event.done) {
            update({ suggestions: event.suggestions });
            return;
          }
          if (event.error) {
            update({ error: event.error });
            return;
          }
          if (event.source)
            update({
              source: event.source,
              sources: event.sources,
              locate: event.locate,
            });
          if (event.delta) {
            answer += event.delta;
            update({ answer });
          }
        }
      }
      update({
        error: 'Answer interrupted. Please retry.',
      });
    } catch {
      if (controller.signal.aborted) update({ error: 'Stopped.' });
      else
        update({
          error: 'Unable to connect to the docs assistant.',
        });
    } finally {
      pending.current = null;
      setBusy(false);
    }
  }

  return (
    <>
      <Button
        ref={trigger}
        aria-expanded={open}
        hidden={open}
        className="fixed right-5 bottom-5 z-40 h-11 rounded-full bg-blue-600 px-5 text-white shadow-lg hover:bg-blue-700"
        onClick={() => {
          const selected = window.getSelection();
          const text = selected?.toString().trim() ?? '';
          setSelection(
            text &&
              text.length <= 140 &&
              selected?.anchorNode?.parentElement?.closest('article,main')
              ? text
              : '',
          );
          setTitle(
            pageTitle ||
              document.querySelector('h1')?.textContent ||
              document.title,
          );
          setOpen(true);
        }}
      >
        <SparklesIcon />
        {'Ask AI'}
      </Button>
      {open && (
        <section
          aria-label={'Docs assistant'}
          onKeyDown={(event) => {
            if (event.key === 'Escape') close();
          }}
          className={
            compact
              ? 'fixed bottom-5 right-3 z-50 flex max-w-[calc(100vw-24px)] max-sm:[&_.call-strip>div]:mx-0 max-sm:[&_.call-strip>div]:px-1 max-sm:[&_.call-strip>div>div]:hidden max-sm:[&_.call-strip>span]:max-w-16 items-center rounded-2xl border bg-background p-1 text-sm shadow-xl [&>*:not(.call-strip)]:hidden'
              : 'fixed right-3 bottom-3 z-50 flex h-[min(670px,calc(100dvh-24px))] w-[min(436px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border bg-background text-sm text-foreground shadow-2xl sm:right-5 sm:bottom-5 sm:max-h-[calc(100dvh-40px)]'
          }
        >
          <header className="flex items-center gap-2 border-b bg-gradient-to-r from-blue-500/10 to-transparent px-4 py-3">
            <SparklesIcon className="size-5 text-blue-500" />
            <strong className="text-base">{'Docs assistant'}</strong>
            <span className="mr-auto text-xs text-muted-foreground">
              {'Agora ConvoAI'}
            </span>
            <Button
              aria-label={'New chat'}
              title={'New chat'}
              variant="ghost"
              size="icon"
              disabled={busy || calling}
              onClick={() => {
                setNotice('');
                setSelection('');
                setTurns([]);
                session.current = activeSession(crypto.randomUUID());
                setDraft('');
                input.current?.focus();
              }}
            >
              <PlusIcon />
            </Button>
            {mute && (
              <Button
                variant="ghost"
                size="icon"
                aria-label={'Minimize call'}
                onClick={() => setCompact(true)}
              >
                <Minimize2Icon />
              </Button>
            )}
            <Button
              aria-label={'Close docs assistant'}
              variant="ghost"
              size="icon"
              onClick={close}
            >
              <XIcon />
            </Button>
          </header>
          <div className="flex items-center gap-2 bg-muted/50 px-5 py-3 text-xs text-muted-foreground">
            <BookOpenIcon className="size-4 shrink-0" />
            <span className="truncate">
              {'Current page ·'} {title}
            </span>
          </div>
          {!calling && (
            <VoiceSettings
              {...{
                deviceId,
                setDeviceId,
                testing,
                setTesting,
              }}
            />
          )}
          {selection && !calling && (
            <button
              type="button"
              disabled={busy}
              className="mx-4 mt-3 truncate rounded-lg bg-blue-500/10 px-3 py-2 text-left text-blue-700 dark:text-blue-300"
              onClick={() =>
                ask(`Explain this documentation excerpt: ${selection}`)
              }
            >
              {'Ask about ·'} {selection}
            </button>
          )}
          <div
            ref={log}
            role="log"
            className="min-h-0 flex-1 space-y-6 overflow-auto overscroll-contain p-5 leading-6 [overflow-wrap:anywhere]"
          >
            {!turns.length && (
              <div className="pt-5">
                <h2 className="mb-2 text-xl font-semibold">
                  {calling ? 'Ask your question' : 'How can I help?'}
                </h2>
                <p className="mb-6 text-muted-foreground">
                  {calling
                    ? 'Interrupt anytime or keep typing after the call.'
                    : 'Ask about an API or select text before opening this panel.'}
                </p>
                {!calling &&
                  [
                    'How does Web RTC Token authentication work?',
                    'What is Cloud Recording?',
                    'How do I join a Web RTC channel?',
                  ].map((q) => (
                    <button
                      type="button"
                      key={q}
                      disabled={calling}
                      onClick={() => ask(q)}
                      className="mb-2 flex w-full items-center gap-2 rounded-xl border p-3 text-left hover:bg-muted"
                    >
                      <CornerDownRightIcon className="size-4 shrink-0 text-blue-500" />
                      {q}
                    </button>
                  ))}
              </div>
            )}
            {turns.map((turn) => (
              <div key={turn.id} className="space-y-3">
                <div className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-blue-600 px-4 py-2 text-white">
                  {turn.phase && (
                    <MicIcon
                      className="mr-1 inline size-3.5"
                      aria-label={'Voice question'}
                    />
                  )}
                  {turn.question}
                </div>
                {turn.phase && (
                  <div className="flex flex-wrap items-center justify-end gap-2 text-xs text-muted-foreground">
                    {turn.original && (
                      <details>
                        <summary className="cursor-pointer">
                          {'Corrected using context'}
                        </summary>
                        {'Transcript ·'} {turn.original}
                      </details>
                    )}
                    <button
                      type="button"
                      className="text-blue-600 hover:underline dark:text-blue-300"
                      disabled={busy || !!draft.trim()}
                      onClick={() => {
                        setDraft(turn.question);
                        input.current?.focus();
                      }}
                    >
                      {calling ? 'Correct by typing' : 'Edit question'}
                    </button>
                  </div>
                )}
                <div className="whitespace-pre-wrap">
                  {turn.phase &&
                  calling &&
                  turn === latest &&
                  spoken &&
                  String(turn.turnId) === String(spoken.turn) &&
                  spoken.status !== 1 &&
                  turn.phase !== 'interrupted' ? (
                    spoken.text || 'Listening…'
                  ) : turn.answer ? (
                    <FlowText
                      text={turn.answer}
                      active={turn === latest && !turn.error && !turn.phase}
                      log={log}
                    />
                  ) : (
                    !turn.error &&
                    turn.phase !== 'interrupted' &&
                    turn.phase !== 'failed' &&
                    (turn.source ? 'Preparing answer…' : 'Reading question…')
                  )}
                </div>
                {turn.phase === 'interrupted' && (
                  <p className="text-xs text-muted-foreground">
                    {'Interrupted'}
                  </p>
                )}
                {turn.phase === 'failed' && (
                  <p role="alert" className="text-red-700 dark:text-red-300">
                    {'Voice answer interrupted. Please ask again.'}
                  </p>
                )}
                {(turn.sources ?? (turn.source ? [turn.source] : [])).map(
                  (citation) => (
                    <div key={citation.url}>
                      <a
                        href={href(citation.url)}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-xl border p-3 text-sm hover:bg-muted"
                      >
                        <BookOpenIcon className="size-4 shrink-0 text-blue-500" />
                        <span className="min-w-0 flex-1">
                          {citation.title}
                          <span className="block truncate text-xs text-muted-foreground">
                            {decodeURIComponent(
                              new URL(citation.url).hash.slice(1),
                            )}
                          </span>
                        </span>
                        <ExternalLinkIcon className="size-4 shrink-0" />
                      </a>
                      {citation.preview && (
                        <details className="mt-1 text-xs text-muted-foreground">
                          <summary className="cursor-pointer py-1">
                            {'Preview source'}
                          </summary>
                          <p className="border-l-2 px-3 leading-5">
                            {citation.preview}
                          </p>
                        </details>
                      )}
                    </div>
                  ),
                )}
                {turn.source && samePage(turn.source.url) && (
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline"
                    onClick={() => {
                      if (turn.source) reveal(turn.source.url);
                      if (calling) setCompact(true);
                    }}
                  >
                    <MapPinIcon className="size-3.5" />
                    {'Show on page'}
                  </button>
                )}
                {turn === latest &&
                  !busy &&
                  !turn.error &&
                  turn.phase !== 'interrupted' &&
                  turn.phase !== 'pending' &&
                  !!turn.suggestions?.length && (
                    <div className="flex flex-wrap gap-2">
                      {turn.suggestions.map((q) => (
                        <button
                          key={q}
                          type="button"
                          className="rounded-full border border-blue-500/25 bg-blue-500/5 px-3 py-1.5 text-xs text-blue-700 hover:bg-blue-500/15 dark:text-blue-300"
                          onClick={() => ask(q)}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
                {turn.error && (
                  <p role="alert" className="text-red-700 dark:text-red-300">
                    {turn.error}{' '}
                    <button
                      type="button"
                      className="underline"
                      disabled={busy || calling}
                      onClick={() => ask(turn.question)}
                    >
                      {'Retry'}
                    </button>
                  </p>
                )}
              </div>
            ))}
          </div>
          {calling && live.state && (
            <div
              className="mx-4 mb-2 rounded-xl bg-blue-500/10 px-3 py-2"
              data-testid="live-caption"
            >
              <p className="text-xs font-medium text-blue-700 dark:text-blue-300">
                {live.state} · {'Nova-3'}
              </p>
              {live.text && (
                <p className="mt-1 text-sm leading-5 [overflow-wrap:anywhere]">
                  {live.text.slice(-100)}
                </p>
              )}
            </div>
          )}
          {notice && !(mute && live.state) && (
            <p role="status" className="mx-5 mb-2 text-xs">
              {notice}
            </p>
          )}
          {mute && (
            <div className="call-strip flex items-center gap-1 [&>div]:flex-1">
              {compact && (
                <span className="ml-2 flex items-center gap-1 text-xs">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  {live.state || notice}
                </span>
              )}
              <CallControls mute={mute} stop={toggleVoice} />
              {compact && (
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={'Expand call'}
                  onClick={() => setCompact(false)}
                >
                  <Maximize2Icon />
                </Button>
              )}
            </div>
          )}
          {
            <form
              className="mx-4 mt-2 flex items-center gap-2 rounded-xl border p-2 focus-within:border-blue-500"
              onSubmit={(e) => {
                e.preventDefault();
                ask(draft);
              }}
            >
              <Button
                type="button"
                variant="ghost"
                hidden={!!mute}
                disabled={busy || testing}
                onClick={toggleVoice}
                className={calling ? 'text-red-600' : 'text-blue-600'}
              >
                {calling ? <PhoneOffIcon /> : <PhoneIcon />}
                {calling ? 'Hang up' : 'Voice call'}
              </Button>
              <input
                disabled={calling && !mute}
                ref={input}
                className="min-w-0 flex-1 bg-transparent px-2 outline-none"
                aria-label={'Question'}
                placeholder={
                  turns.length ? 'Ask a follow-up…' : 'Ask a question…'
                }
                maxLength={500}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              {busy ? (
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  aria-label={'Stop answer'}
                  onClick={() => pending.current?.abort()}
                >
                  <SquareIcon />
                </Button>
              ) : (
                <Button
                  type="submit"
                  size="icon"
                  aria-label={'Send'}
                  disabled={busy || (calling && !mute) || !draft.trim()}
                  className="rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  <ArrowUpIcon />
                </Button>
              )}
            </form>
          }
          <p className="p-3 text-center text-xs text-muted-foreground">
            {
              'Public questions only. Search uses Agora MCP. Calls use Agora and speech providers. Temporary callbacks use localhost.run until hangup.'
            }
          </p>
        </section>
      )}
    </>
  );
}
