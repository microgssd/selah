import 'server-only';
import Anthropic from '@anthropic-ai/sdk';
import type { Day } from './church-year';
import { gather, runTool, systemPrompt, TOOLS, type ChatMessage, type Citation } from './selah-tools';
import type { TranslationId } from './translations';

export type { ChatMessage, Citation };

const MODEL = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-6';
const MAX_TOOL_ROUNDS = 3;

/**
 * One Selah AI turn. Three things keep it quick and cheap:
 * 1. the obvious lookups happen first, on our own server, so most answers take a single call;
 * 2. the long instructions are cached by the API, so they are not paid for in full each time;
 * 3. words are sent to the reader as they are written.
 * `onText(null)` means: forget what was sent so far, the model is looking something up.
 */
export async function askSelah(history: ChatMessage[], t: TranslationId, today: Day, onText: (s: string | null) => void = () => {}, client = new Anthropic({ maxRetries: 2, timeout: 45_000 })) {
  const cites = new Map<string, Citation>();
  const asked = history.at(-1)!, before = history.filter((m) => m.role === 'user').at(-2)?.content ?? '';
  const found = await gather(asked.content, before, t, today, cites);
  const messages: Anthropic.MessageParam[] = [...history.slice(0, -1).map((m) => ({ role: m.role, content: m.content })), { role: 'user', content: `${found}\n\n${asked.content}` }];

  for (let round = 0; round <= MAX_TOOL_ROUNDS; round++) {
    let sent = false;
    const stream = client.messages.stream({
      model: MODEL,
      max_tokens: 1200,
      system: [{ type: 'text', text: systemPrompt(t), cache_control: { type: 'ephemeral' } }], // tools come before this, so they are cached too
      tools: TOOLS as Anthropic.Tool[],
      tool_choice: round === MAX_TOOL_ROUNDS ? { type: 'none' } : { type: 'auto' },
      messages,
    });
    stream.on('text', (s) => { sent = true; onText(s); });
    const res = await stream.finalMessage();
    const uses = res.content.filter((b): b is Anthropic.ToolUseBlock => b.type === 'tool_use');
    if (res.stop_reason !== 'tool_use' || !uses.length) {
      const answer = res.content.filter((b): b is Anthropic.TextBlock => b.type === 'text').map((b) => b.text).join('\n').trim();
      // Keep only the passages the answer mentions.
      return { answer, citations: [...cites.values()].filter((c) => answer.includes(c.ref.split(':')[0])) };
    }
    if (sent) onText(null);
    messages.push({ role: 'assistant', content: res.content });
    messages.push({
      role: 'user',
      content: await Promise.all(uses.map(async (u) => ({
        type: 'tool_result' as const,
        tool_use_id: u.id,
        content: await runTool(u.name, u.input as Record<string, unknown>, t, cites).catch((err) => { console.error('selah tool failed', err); return 'The lookup failed. Answer without quoting this passage.'; }),
      }))),
    });
  }
  return { answer: 'Sorry, I couldn’t finish that answer. Please try asking again.', citations: [] as Citation[] };
}
