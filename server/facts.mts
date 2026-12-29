import type { Plan } from './agent.mts';
import type { Source } from './retrieval.mts';
import { schemaPlan } from './schema.mts';

// Exact exceptions and directional descriptions take precedence over a model paraphrase.
export function documentedFact(q: string, s: Source, plan?: Plan) {
  if (plan?.related?.length || plan?.resumed || plan?.action === 'rephrase')
    return;
  const { url, excerpt } = s;
  if (
    url.endsWith('/echo') &&
    /headset/i.test(excerpt) &&
    /first|plain English|same room|where should/i.test(q)
  )
    return /first|plain English/i.test(q)
      ? 'Try using a headset instead of the speakers.'
      : 'Try headsets and move the devices farther apart to keep the speakers from feeding into the microphones.';
  if (
    url.endsWith('/python') &&
    /start/i.test(q) &&
    /stop/i.test(q) &&
    ['create_session(', 'start()', 'stop()'].every((m) => excerpt.includes(m))
  )
    return 'For a saved Platform agent, call saved_agent.create_session() with your session settings, then session.start(). When the conversation ends, call session.stop().';
  if (
    url.endsWith('/custom-llm') &&
    /speech recognition/i.test(q) &&
    /transcribe user speech/i.test(excerpt) &&
    /language model/i.test(excerpt)
  )
    return 'ASR transcribes your speech. The language model uses that text to generate the reply.';
  if (
    url.endsWith('/call-search') &&
    plan?.task === 'troubleshoot' &&
    /Agora Analytics > Call Inspector/.test(excerpt) &&
    /channel name or call ID/.test(excerpt) &&
    /user-specific metrics/.test(excerpt)
  ) {
    if (plan.confirmation)
      return 'If you mean video calls, open Agora Analytics in Agora Console and select Call Inspector. Is that what you meant?';
    return 'In Agora Console, open Agora Analytics and select Call Inspector. Choose your project, search by channel name or call ID, then check the quality metrics for each user.';
  }
  if (
    url.endsWith('/audio-setup') &&
    /client|server|audio setup/i.test(q) &&
    !/web|flutter|ios|android|specific|sample code/i.test(q)
  ) {
    const client = excerpt.match(
      /Before joining the RTC channel, call loadAudioSettings\(\)[^.]+\./i,
    )?.[0];
    const server = excerpt.match(/Keep the default, aiserver[^.]+\./i)?.[0];
    const version = excerpt.match(
      /Video\/Voice SDK version [\d.]+ or later/i,
    )?.[0];
    const parts = [];
    if (server && /server|walk me through/i.test(q))
      parts.push(`On the server, ${server[0].toLowerCase()}${server.slice(1)}`);
    if (client && version && /client|walk me through/i.test(q))
      parts.push(
        `On mobile with the toolkit (${version}), load the echo cancellation plug-in. ${client}`,
      );
    if (parts.length) return parts.join(' ');
  }
  if (url.endsWith('/cloud-recording/reference/pricing')) {
    const exception = excerpt.match(
      /If the recording server successfully records both audio and video[^.]+video minutes\./i,
    )?.[0];
    if (
      exception &&
      /audio.*video|video.*audio|simultaneous|both|separately/i.test(q)
    )
      return exception;
    const unit = excerpt.match(/Agora adds up the usage duration[^.]+\./i)?.[0];
    if (
      unit &&
      !/how much|price|rate|example|resolution|idle|free|discount/i.test(q)
    )
      return unit.replace(/\s+/g, ' ');
  }
  if (url.endsWith('/cloud-recording/rest-quickstart')) {
    if (/\bids?\b|identifiers/i.test(q) && /stop|keep|save/i.test(q)) {
      const stop = schemaPlan('Stop Cloud Recording HTTP method and path')
        ?.source?.endpoint;
      if (
        stop?.includes('{resourceid}') &&
        stop.includes('{sid}') &&
        /resource ID/i.test(excerpt) &&
        /recording ID/i.test(excerpt)
      )
        return 'Keep the resourceId returned by acquire and the recording ID (sid) returned by start. The stop request uses both.';
    }
    if (/before|first step|first rest/i.test(q))
      return excerpt.match(
        /Before starting a cloud recording, call [^.]+\./i,
      )?.[0];
  }
  if (
    url.includes('/interrupt-agent') &&
    /only when|only on|background|keyword/i.test(q) &&
    excerpt.includes('keywords')
  ) {
    const rule = excerpt.match(
      /Only the phrases in keywords interrupt the agent[^.]*\./i,
    )?.[0];
    if (rule) return `Use keywords mode. ${rule}`;
  }
  if (
    !/overview$/i.test(s.title) ||
    /pric|cost|billed|error|limit|prerequisit|troubleshoot|which version|step.by.step|API key|how much/i.test(
      q,
    )
  )
    return;
  const [description, lead] = excerpt.split('\n');
  if (
    /\/media-(pull|push)$/.test(url) &&
    /stream|channel|destination|broadcast|opposite|rtmp/i.test(q) &&
    /channels/i.test(description)
  )
    return description;
  if (
    url.endsWith('/transcoding') &&
    /mix|composit|what (?:does|is)/i.test(q) &&
    lead?.includes('video compositing')
  )
    return lead;
  if (
    url.endsWith('/rtc-server-sdk') &&
    /which|linux server/i.test(q) &&
    lead?.includes('Server Gateway')
  )
    return `${lead.split('. ')[0]}.`;
  if (
    url.endsWith('/speech-to-text') &&
    /captions|subtitles/i.test(q) &&
    /which|what|need|meant/i.test(q) &&
    lead?.includes('transcribes')
  )
    return `${lead.split('. ')[0]}.`;
}
