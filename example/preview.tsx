import { useEffect, useState, type ReactNode } from 'react';

export function Preview({ children }: { children: ReactNode }) {
  const [state, setState] = useState('checking');
  async function unlock(code = '') {
    setState('checking');
    try {
      const result = await fetch('/docvoice/access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      setState(
        result.status === 204
          ? 'ready'
          : result.status === 401
            ? code
              ? 'invalid'
              : 'locked'
            : 'offline',
      );
    } catch {
      setState('offline');
    }
  }
  useEffect(() => {
    const code = new URLSearchParams(location.hash.slice(1)).get('invite');
    if (code)
      history.replaceState(null, '', location.pathname + location.search);
    let cancelled = false;
    void fetch('/docvoice/status', { cache: 'no-store' })
      .then((r) => {
        if (cancelled) return;
        if (r.status === 401) return unlock(code ?? '');
        setState(r.status === 204 ? 'ready' : 'offline');
      })
      .catch(() => setState('offline'));
    return () => {
      cancelled = true;
    };
  }, []);
  if (state === 'ready') return children;
  return (
    <main>
      <article>
        <small>DOCVOICE　/　PREVIEW</small>
        <h1>English documentation assistant</h1>
        {state === 'checking' ? (
          <p role="status">
            Connecting to DocVoice… The first visit may take a minute.
          </p>
        ) : state === 'offline' ? (
          <button onClick={() => location.reload()}>
            Connection failed. Try again
          </button>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void unlock(
                String(new FormData(e.currentTarget).get('code')).trim(),
              );
            }}
          >
            <p role="status">
              {state === 'invalid'
                ? 'Invalid code. Check your invitation.'
                : 'Open your invitation link or enter your preview code.'}
            </p>
            <input
              aria-label="Preview code"
              name="code"
              type="password"
              required
              autoComplete="off"
              placeholder="Preview code"
            />{' '}
            <button>Open demo</button>
          </form>
        )}
      </article>
    </main>
  );
}
