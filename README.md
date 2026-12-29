# DocVoice for Agora

An English documentation assistant for React 19. The React widget runs in your page and the Bun service runs separately. Text and Agora ConvoAI calls share the same agent, session, citations and search tools. This repository includes a runnable example, the compiled widget and a compact English knowledge snapshot. No docs-portal checkout is needed to try it.

[Run locally](#run-locally) · [Embed in React](#embed-in-react) · [Enable voice](#optional-voice) · [Verify](#verification)

## Run locally

For the default text demo, use Bun 1.4.2, Node.js 24, Bash and curl. No API key or manually started model is required. Allow at least 3 GB of free disk space for the first installation. Try the following on a machine supported by the prebuilt node-llama-cpp runtime.

```sh
git clone https://github.com/crimson00707/agora-docvoice.git
cd agora-docvoice
bun install --frozen-lockfile
bun run dev
```

On first launch, DocVoice downloads [Qwen3-4B-Instruct-2507 Q4_K_M](https://huggingface.co/unsloth/Qwen3-4B-Instruct-2507-GGUF/tree/a06e946bb6b655725eafa393f4a9745d460374c9) (2.50 GB, Apache 2.0) from Hugging Face with a [ModelScope fallback](https://modelscope.cn/models/unsloth/Qwen3-4B-Instruct-2507-GGUF). It verifies the file against a pinned SHA-256 before loading it. Subsequent launches reuse the verified file in `~/.cache/agora-docvoice` or `$XDG_CACHE_HOME/agora-docvoice`. Set `DOCVOICE_GGUF_PATH` for an existing copy of this exact file. The local model runs on loopback with a 6,144-token context and one active generation. Keep trials sequential. Ctrl+C stops the services.

Once the API is listening, open [the standalone demo](http://127.0.0.1:3210/) and select **Ask AI**. The API defaults to 8892. Local inference carries no model API fee. Compute, network and storage are yours. Broad searches still send keywords to Agora MCP and need network access. Voice requires separate credentials and can incur charges.

### Optional configuration

For voice or a different model, create a private `~/.docvoice.env` using [.env.example](.env.example) and run `chmod 600 ~/.docvoice.env`. Use `DOCVOICE_ENV` to select another private file. Keep secrets outside the repository. Shell settings take precedence.

To skip the download and local inference, set `DOCVOICE_MODEL_URL` to an OpenAI-compatible base URL (without the chat completions suffix), `DOCVOICE_MODEL` to the model ID and `DOCVOICE_MODEL_KEY` if needed. The provider must support streaming chat completions and JSON instruction following. External providers may bill separately. This option also works when no compatible local inference binary is available.

## Embed in React

With the two repositories side by side, run this command **in your documentation site**. Only the local widget package is needed in the site. It includes a compiled ES module, type declarations and isolated styles. Keep the package directory available while developing.

```sh
bun add ../agora-docvoice/widget
```

Mount once in the English layout. This is an opt-in development example for the global docs portal. In a checkout with the legacy demo, replace the old mount to avoid two panels.

```tsx
import { DocVoice } from 'agora-docvoice-react';

export function DocsAssistant({ locale }: { locale: string }) {
  if (!import.meta.env.DEV || locale !== 'en') return null;
  return <DocVoice apiUrl="http://127.0.0.1:8892" locale="en" />;
}
```

Start your docs site normally. In a second terminal, run the following from **agora-docvoice**. Match the exact browser origin, including hostname and port. Stop the standalone example first if it uses the same API port.

```sh
DOCVOICE_UI_ORIGIN=http://127.0.0.1:3000 bun run server
```

To move the React package without the repository, run `bun pm pack` inside `widget/` and install the resulting tarball in the host. For a shared deployment, serve the API behind a trusted authenticated HTTPS proxy and set `apiUrl="/docvoice"`. Strip this prefix when forwarding, disable buffering for streamed responses, set `DOCVOICE_UI_ORIGIN`, and overwrite both `X-Docvoice-User` and `X-Docvoice-Proxy` at the proxy. The latter must match a private `DOCVOICE_PROXY_SECRET` of at least 32 characters. Never expose the development API directly. Keep a session on one server process.

### Host integration

| Prop | Behavior |
| --- | --- |
| `apiUrl` | Trusted API base for text, RTC scripts, captions and voice operations. Defaults to `/docvoice`. |
| `pagePath`, `pageTitle` | Optional canonical English path and title. Defaults to the browser pathname and first heading. |
| `citationHref(url)` | Optional host link mapping. Defaults to the original official URL. |
| `onLocate(url)` | Return true to handle same-page field navigation. Otherwise use the portal hash, scrolling and highlighting behavior. |
| `nonce` | Optional style nonce for the shadow root. Allow scripts from the trusted API origin for voice. |

Select up to 140 characters in an article or main element before opening the panel to ask about a passage. The widget uses the host font. Its styles are isolated in a shadow root.

## Integrated example

These screenshots show text chat in the English documentation site. The standalone example uses a smaller host page with the same widget.

![English Agora documentation with the Docs assistant open on the right and the question field and Voice call button at the bottom](docs/images/assistant.png)

These examples were captured in text chat. Open a citation to check the answer against the English documentation.

| Follow up on a parameter | Switch topics in one message |
| --- | --- |
| Ask about the default for `idle_timeout`, then ask “What's the minimum?” The assistant keeps the same field and distinguishes the 30-second default from the 0-second minimum. | Start a new chat and ask how to check video call quality. Then ask how to build a voice agent. The citation changes from **Call Inspector** to **Voice agent quickstart**. |
| ![Two questions about idle_timeout with both answers citing properties.idle_timeout](docs/images/parameter-guide.png) | ![The conversation switches from inspecting calls to building a voice agent with the Agora CLI](docs/images/switch-guide.png) |

## Optional voice

**Billing.** The [Agora Voice Agent v2 rate card](https://docs.agora.io/en/ai/v2/reference/pricing) lists 300 free audio task minutes per month across a developer account, then USD 0.10 per minute. RTC is metered separately. The listed managed Deepgram Nova-3 and MiniMax 2.6 Turbo services are included in that task rate. Local Qwen does not waive the agent charge. Check the current rate card, remaining account quota and contract terms before starting a call. No Agora credentials or public callbacks are provided by default.

Use your own Agora project with RTC, RTM and Conversational AI access. This demo uses the US region, Deepgram Nova-3 for English recognition, a custom LLM callback and MiniMax English speech. Check project permissions and usage charges before calling.

1. Configure a trusted HTTPS reverse proxy or tunnel with a dedicated origin pointing **only** to `http://127.0.0.1:8893`. Forward POST, Authorization and streaming responses without buffering. Never expose the UI, model or API ports.
2. Add these settings to the private file. Replace placeholders and use an origin without a path or trailing slash. Restart the launcher. It starts the restricted relay on port 8893 when this origin is configured.
3. Select **Voice call**, allow microphone access and wait for the greeting. Hang up before stopping the launcher or tunnel. Use one call at a time and keep each trial under nine minutes.

```dotenv
NEXT_PUBLIC_AGORA_APP_ID=your_project_app_id
NEXT_AGORA_APP_CERTIFICATE=your_project_certificate
DOCVOICE_CALLBACK_ORIGIN=https://your-callback.example.org
```

The callback path is `/api/convoai/chat/completions`. A per-call bearer key authorizes it. Without credentials or a callback, text still works. An optional temporary tunnel via localhost.run is disabled by default. Only with approval for third-party transit, omit the fixed origin and set `DOCVOICE_TEMPORARY_KNOWN_HOSTS` to an independently verified SSH known-hosts file for localhost.run. The tunnel handles transcripts and temporary keys.

## Acceptance script

| Input | Expected result |
| --- | --- |
| Type “How does Web RTC Token authentication work?” | An English response with an Agora RTC citation. |
| Ask “Can you send the source link?” | Same citation. |
| During a call ask “Let's change the topic. How can I build a conversational AI agent?” | The first reply switches to the voice agent quickstart. |
| Interrupt with “Explain it more simply.” | A shorter explanation on the same topic. |
| Hang up and type “Send me the documentation link.” | An agent guide, with no return to Token authentication. |
| Send a comma | A clarification without replaying the previous answer. |

## Verification

- `bun run check`, `bun run test` and `bun run build` cover types, snapshot integrity, conversation logic, UI, voice lifecycle, component packaging and the example build.
- `bun run verify:live` uses your model and live MCP to check English answers, a simulated streaming voice callback and a follow-up citation.
- `bun run replay` runs [58 public English questions](tools/dialogues.json). Pass an output filename to save results for comparison. This uses live services and may incur charges. A completed request is not a quality score.
- See [extraction checks](docs/verification.md) for the comparison against the integrated version. A live call is still required to judge speech recognition, interruption and audio quality.

## Updating the knowledge snapshot

The server uses [Agora MCP](https://mcp.agora.io) for broad search and [a versioned snapshot](server/knowledge.json) for high-precision lookups. The snapshot includes 43 English guides and 90 published operations across eight API groups. It does not mirror the full site. To refresh it from a trusted, clean docs-portal checkout with dependencies installed, run `bun run sync:docs ../docs-portal` and `bun run test`. The importer executes the checkout's route module. Review the diff, including changed English paths, before committing. Restart the server after replacing the snapshot.

The model adapter is in [answer.mts](server/answer.mts), routing in [agent.mts](server/agent.mts), and the voice and text endpoints in [server.mts](server/server.mts). Run `bun run build:widget` after editing widget sources and include the updated bundle.

Use public questions only. The model receives questions, recent context and retrieved excerpts. Searches send keywords to Agora MCP. Voice also involves Agora, speech providers and the callback operator. The app keeps recent turns in server memory with a 15-minute inactivity window and a session identifier in browser session storage. Provider retention is separate. The local server is for development only. Do not commit configuration, logs, transcripts or recordings.

## Vercel-only preview

The preview runs the widget and a Bun function in one Vercel project. The function calls the configured model, English docs MCP, and Agora directly. Audio travels through Agora RTC. The site needs no separate application host.

### Local verification

Run `bun run test`, `bun run check`, and `bun run build:preview`. With a private model configuration outside the repository, start the local preview with `bun --env-file="$HOME/.config/docvoice/agent.env" tools/preview-local.mts`. Open http://127.0.0.1:3211/open. This loopback harness substitutes memory for Blob, creates a new function handler on every request, and disables real calls. Restarting clears the local sessions. The ordinary `bun run dev` launcher still supports local inference.

The cloud simulation exercises invitation checks, owner isolation, simultaneous call preparation, text and voice continuity, interrupted requests, hangup, expiry and authenticated encryption. It uses mock Agora start and stop operations. Run `bun run verify:live` with `DOCVOICE_ENV` set to the model configuration path to test live retrieval and generation.

### Cloud configuration after team approval

1. Use a Vercel team whose plan permits the intended use. Deploy the complete project from its root with the committed `vercel.json`. The preview build emits the RTC and caption scripts as static assets. A frontend-only upload cannot run the backend.
2. Connect a dedicated **private** Vercel Blob store in the function region. Scope `BLOB_READ_WRITE_TOKEN` and all service credentials to the intended deployment environment. Use a stable HTTPS origin and set `DOCVOICE_UI_ORIGIN` to that origin without a trailing slash.
3. Set two distinct server-only random secrets, `DOCVOICE_INVITE` and `DOCVOICE_PROXY_SECRET`. Generate each with `openssl rand -hex 32`. The latter protects cookies and encrypted state. Rotating it invalidates sessions. Set `DOCVOICE_MODEL_URL` to an HTTPS Chat Completions base including /v1, `DOCVOICE_MODEL` and `DOCVOICE_MODEL_KEY`. Set `NEXT_PUBLIC_AGORA_APP_ID` and `NEXT_AGORA_APP_CERTIFICATE` for calls. Never prefix private keys with VITE_.
4. Allow Agora to reach /api/convoai/chat/completions on this origin. The callback uses a per-call bearer token. Check that deployment protection does not block it. Never disable access controls across unrelated deployments.
5. By default, verify unauthenticated access is denied, then open /#invite=<invitation> privately. To allow everyone to use the demo at /, set DOCVOICE_PUBLIC_PREVIEW=true on the server and redeploy. In this mode DOCVOICE_INVITE is ignored and any visitor can consume quota. Keep DOCVOICE_PROXY_SECRET private. The browser removes the fragment and receives an eight-hour HttpOnly cookie. Anyone holding the invite can consume quota. Confirm model access from the deployment, test an English question and a real microphone call, interrupt it, switch topics and request the source after hanging up. Check that the old callback is rejected.

### Trial limits

The private store holds one bounded encrypted record using AES-256-GCM and conditional writes. It includes recent questions and answers, citations, call identifiers and event text. It excludes raw audio, provider keys and the App Certificate. Idle conversations expire logically after 15 minutes and are removed on the next successful write. The blob has a one-day TTL renewed on write, with deletion evaluated daily by the provider. A call is limited to ten minutes. The service allows one simultaneous call, up to 20 sessions, 40 combined text and voice turns and four call preparations per minute. Event polling runs about every 1.2 seconds during calls. This design targets small trials. Monitor storage operations, function invocations and provider usage separately. Rate limits do not cap spending.
