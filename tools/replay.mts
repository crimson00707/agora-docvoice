import { createApp } from '../server/server.mts';
import groups from './dialogues.json';
const app = createApp();
const results = [];
for (const [group, questions] of Object.entries(groups)) {
  let session = crypto.randomUUID();
  for (const [index, question] of questions.entries()) {
    const id = group + String(index + 1).padStart(2, '0');
    if (id === 'D06') session = crypto.randomUUID();
    const response = await app.request('/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        session,
        question,
        page: '/en/introduction',
        locale: 'en',
      }),
    });
    if (!response.ok) throw Error(id + ' HTTP ' + response.status);
    const parts = (await response.text())
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line));
    if (!parts.at(-1)?.done) throw Error(id + ' incomplete response');
    const text = parts.map((part) => part.delta ?? '').join('');
    const sources = parts[0].sources?.map((s: { url: string }) => s.url) ?? [];
    results.push({ id, text, sources });
    console.log(id, sources.length, text.slice(0, 90));
  }
}
if (process.argv[2])
  await Bun.write(process.argv[2], JSON.stringify(results, null, 2));
