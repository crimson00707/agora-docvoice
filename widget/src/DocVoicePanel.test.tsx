import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { DocVoicePanel } from './DocVoicePanel';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('keeps English requests and citations in their own session', async () => {
  const mock = vi.fn(
    async (_url: string, _opts: RequestInit) =>
      new Response(
        '{"source":{"title":"Authentication","url":"https://docs.agora.io/en/rtc"}}\n{"delta":"Use a Token."}\n{"done":true}\n',
      ),
  );
  vi.stubGlobal('fetch', mock);
  render(<DocVoicePanel />);
  fireEvent.click(screen.getByRole('button', { name: 'Ask AI' }));
  fireEvent.change(screen.getByRole('textbox'), {
    target: { value: 'How do I use a Token?' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));
  expect(await screen.findByText('Use a Token.')).toBeInTheDocument();
  const body = JSON.parse(String(mock.mock.calls[0][1].body));
  expect(body.locale).toBe('en');
  expect(
    JSON.parse(sessionStorage.getItem('docvoice.en.session.v1') ?? '{}').id,
  ).toBe(body.session);
  expect(screen.getByRole('link')).toHaveAttribute(
    'href',
    'https://docs.agora.io/en/rtc',
  );
});

it('uses host-provided server, route, title, citation and location callbacks', async () => {
  const url = 'https://docs.agora.io/en/agent#properties.idle_timeout';
  const onLocate = vi.fn(() => true);
  const mock = vi.fn(
    async (_url: string, _init: RequestInit) =>
      new Response(
        [
          { source: { title: 'Agent', url }, locate: true },
          { delta: '30 seconds.' },
          { done: true },
        ]
          .map((x) => JSON.stringify(x))
          .join('\n') + '\n',
      ),
  );
  vi.stubGlobal('fetch', mock);
  const view = render(
    <DocVoicePanel
      apiUrl="/assistant/"
      pagePath="/en/agent"
      pageTitle="Agent docs"
      onLocate={onLocate}
      citationHref={() => '/en/agent#properties.idle_timeout'}
    />,
  );
  fireEvent.click(view.getByRole('button', { name: 'Ask AI' }));
  expect(view.getByText(/Agent docs/)).toBeInTheDocument();
  fireEvent.change(view.getByRole('textbox'), {
    target: { value: 'Default idle_timeout?' },
  });
  fireEvent.click(view.getByRole('button', { name: 'Send' }));
  expect(await view.findByText('30 seconds.')).toBeInTheDocument();
  expect(mock.mock.calls[0][0]).toBe('/assistant/chat');
  expect(JSON.parse(String(mock.mock.calls[0][1].body)).page).toBe('/en/agent');
  expect(view.getByRole('link').getAttribute('href')).toMatch(
    /\/en\/agent#properties.idle_timeout$/,
  );
  expect(onLocate).toHaveBeenCalledWith(url);
});
