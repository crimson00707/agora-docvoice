import { createRoot } from 'react-dom/client';
import { DocVoice } from '../widget';
import './style.css';
import { Preview } from './preview';
const title = 'Start a conversational AI agent';
const page = '/en/api-reference/api-ref/conversational-ai/v2/join';
function Example() {
  return (
    <>
      <header>
        <strong>DocVoice</strong>
        <span>English documentation demo</span>
        <a href={'https://docs.agora.io' + page}>API reference ↗</a>
      </header>
      <main>
        <article>
          <small>VOICE AGENT　/　REST API　/　V2</small>
          <h1>{title}</h1>
          <p>
            Start an agent in an RTC channel. Open <b>Ask AI</b> to explore the
            request, follow up on a field, or switch to another Agora product.
          </p>
          <pre>
            <b>POST</b> /v2/projects/&#123;appid&#125;/join
          </pre>
          <h2>Request field</h2>
          <section id="properties.idle_timeout">
            <code>properties.idle_timeout</code> <em>seconds</em>
            <p>
              By default, the agent waits 30 seconds after all specified remote
              users leave the channel. Set this field to zero to disable the
              idle timeout.
            </p>
          </section>
        </article>
        <aside>
          <h2>Try a conversation</h2>
          <p>What is the default idle_timeout in the Start Agent API?</p>
          <p>What's the minimum?</p>
          <p>How can I check the quality of my video calls?</p>
          <p>Can you send me the source link?</p>
        </aside>
      </main>
      <DocVoice
        apiUrl={import.meta.env.VITE_DOCVOICE_API || 'http://127.0.0.1:8892'}
        pagePath={page}
        locale="en"
      />
    </>
  );
}
createRoot(document.getElementById('root')!).render(
  import.meta.env.VITE_DOCVOICE_API === '/docvoice' ? (
    <Preview>
      <Example />
    </Preview>
  ) : (
    <Example />
  ),
);
