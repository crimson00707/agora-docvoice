import type { Plan } from './agent.mts';
import type { Source, Turn } from './retrieval.mts';

export const instructions = {
  concept:
    'Explain the purpose in plain language and relate it to the user’s goal. Give an example only if requested.',
  setup:
    'State prerequisites, first actions in order and how to verify success. If only prerequisites were requested stop there. Separate client from server.',
  parameter:
    'Give only the requested field property first. Preserve type, value, units and constraints. Do not confuse omission with zero, null or a sample value.',
  operation:
    'Answer only the requested step. Name methods and call order when documented. Mention inputs or IDs only if the user asks. Do not invent requests.',
  troubleshoot:
    'Explain the likely trigger and a documented check or recovery step. Do not diagnose without evidence.',
  billing:
    'Lead with the billing unit, then conditions and exceptions. Never estimate undocumented prices or assume free usage.',
  compatibility:
    'State supported platforms, versions or limits first. Distinguish unknown from unsupported. Ask for a missing platform only if needed.',
  choice:
    'Recommend the best fit for the stated goal first. Compare on that same dimension. Keep fallback choices conditional.',
};
export type Task = keyof typeof instructions;
export function taskOf(q: string): Task {
  if (
    /compare|difference|versus|which (?:product|service|one)|better|instead|otherwise|prefer/i.test(
      q,
    )
  )
    return 'choice';
  if (
    /error|fail|doesn.t work|can.t hear|no sound|troubleshoot|freez|expir|keeps getting/i.test(
      q,
    )
  )
    return 'troubleshoot';
  if (/billing|billed|cost|price|pricing|charged?|fees?|pay for/i.test(q))
    return 'billing';
  if (
    /parameter|field|default|minimum|maximum|lowest|highest|required|omit|leave .*out|[a-z]_+[a-z]/i.test(
      q,
    )
  )
    return 'parameter';
  if (/support|compatib|versions?|limit|available on|can .*accept/i.test(q))
    return 'compatibility';
  if (
    /set ?up|build|from scratch|quickstart|prerequisite|integrate|get started|first app/i.test(
      q,
    )
  )
    return 'setup';
  if (
    /how |method|endpoint|call |start |stop |configure|request|what ids/i.test(
      q,
    )
  )
    return 'operation';
  return 'concept';
}
export const simpler =
  /simpl(?:e|er|ify|y)|shorter|briefly|plain (?:english|language)|rephrase|one sentence|say that again/i;
export function style(q: string, plan: Plan | undefined, history: Turn[]) {
  const preference = history
    .slice()
    .reverse()
    .find((t) => /from now on|always/i.test(t.question));
  return [
    instructions[plan?.task ?? taskOf(q)],
    plan?.alternatives?.length
      ? 'The first source is the preferred option. Describe the backup only if supported.'
      : '',
    preference && /brief|short/i.test(preference.question) ? 'Stay brief.' : '',
    /example|for instance/i.test(q)
      ? 'Use one concrete example supported by the excerpt.'
      : '',
    /right\?|correct\?|is that/i.test(q)
      ? 'Start with a direct confirmation or correction, without repeating the last answer.'
      : '',
    'Never start with a filler like Sure! Answer the underlying question, not the history.',
  ].join(' ');
}
export function suggestions(
  source: Source,
  plan: Plan,
  history: Turn[],
  q: string,
) {
  const f = source.field;
  const next: Record<Task, string[]> = {
    concept: ['What is a practical example?', 'How do I get started?'],
    setup: ['What do I need before I start?', 'How do I verify it works?'],
    operation: ['Which inputs are required?', 'What do I do next?'],
    parameter: ['What type is this field?', 'Is it required?'],
    troubleshoot: ['What should I check first?', 'How can I verify the fix?'],
    choice: ['How do these options differ?', 'Which one suits my use case?'],
    compatibility: ['What limits apply?', 'Which platforms are supported?'],
    billing: [
      'What is the billing unit?',
      'Can you give me a billing example?',
    ],
  };
  const used = [
    q,
    ...history
      .filter((t) => t.source?.url === source.url)
      .map((t) => t.question),
  ].join(' ');
  return [
    ...(f?.minimum != null && !/minim|range|lowest/i.test(used)
      ? ['What is the minimum?']
      : []),
    ...(f?.maximum != null && !/maxim|range|highest/i.test(used)
      ? ['What is the maximum?']
      : []),
    ...(f?.default !== undefined && !/default|omit/i.test(used)
      ? ['What is the default?']
      : []),
    ...next[f ? 'parameter' : (plan.task ?? taskOf(q))],
    'Explain it more simply.',
    'Send me the documentation link.',
  ]
    .filter((s) => !used.toLowerCase().includes(s.toLowerCase()))
    .slice(0, 2);
}
