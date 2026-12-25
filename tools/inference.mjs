import { createServer } from 'node:http';
import { once } from 'node:events';
import { modelID } from './weights.mjs';

// Keep the reference model's prompt history, context and single generation slot.
export async function inference(modelPath, signal) {
  const { getLlama, LlamaChatSession } = await import('node-llama-cpp');
  const llama = await getLlama({ build: 'never' });
  const model = await llama.loadModel({ modelPath });
  const ctx = await model.createContext({ contextSize: 6144, sequences: 1 });
  signal.throwIfAborted();
  const server = createServer(async (req, res) => {
    if (
      req.url != '/v1/chat/completions' ||
      req.method !== 'POST' ||
      req.headers.origin ||
      req.headers.host !== '127.0.0.1:' + server.address().port
    )
      return res.writeHead(403).end();
    let session, seq;
    try {
      let data = '';
      for await (const chunk of req) {
        data += chunk;
        if (data.length > 64000) return res.writeHead(413).end();
      }
      const { messages, max_tokens } = JSON.parse(data);
      if (!Array.isArray(messages) || messages.length < 2)
        return res.writeHead(400).end();
      if (!ctx.sequencesLeft) return res.writeHead(429).end();
      seq = ctx.getSequence();
      session = new LlamaChatSession({
        contextSequence: seq,
        systemPrompt: messages[0].content,
      });
      session.setChatHistory([
        session.getChatHistory()[0],
        ...messages
          .slice(1, -1)
          .map((m) =>
            m.role === 'user'
              ? { type: 'user', text: m.content }
              : { type: 'model', response: [m.content] },
          ),
      ]);
      const abort = new AbortController();
      res.on('close', () => abort.abort());
      res.writeHead(200, { 'Content-Type': 'text/event-stream' });
      const write = (delta, finish_reason = null) =>
        res.write(
          'data: ' +
            JSON.stringify({
              id: 'local',
              model: modelID,
              object: 'chat.completion.chunk',
              created: Math.floor(Date.now() / 1000),
              choices: [{ index: 0, delta, finish_reason }],
            }) +
            '\n\n',
        );
      await session.prompt(messages.at(-1).content, {
        temperature: 0,
        signal: AbortSignal.any([signal, abort.signal]),
        maxTokens: Math.min(max_tokens || 300, 2048),
        onTextChunk: (content) => write({ content }),
      });
      write({}, 'stop');
      res.end('data: [DONE]\n\n');
    } catch {
      res.destroy();
    } finally {
      session?.dispose();
      seq?.dispose();
    }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return {
    url: 'http://127.0.0.1:' + server.address().port + '/v1',
    async close() {
      server.close();
      server.closeAllConnections();
      await llama.dispose();
    },
  };
}
