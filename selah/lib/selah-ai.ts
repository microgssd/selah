import 'server-only';
import Anthropic from '@anthropic-ai/sdk';
import { runTool, systemPrompt, TOOLS, type ChatMessage, type Citation } from './selah-tools';
import type { TranslationId } from './translations';

export type { ChatMessage, Citation };

const MODEL = process.env.ANTHROPIC_MODEL ?? 'claude-sonnet-5-6';
const MAX_TOOL_ROUNDS = 5;

/** Runs one Selah AI turn: the model may look up passages a few times before answering. */
export async function askSelah(history: ChatMessage[], translation: TranslationId) {
  const client = new Anthropic(); // reads ANTHROPIC_API_KEY
  const cites = new Map<string, Citation>();
  const messages: Anthropic.MessageParam[] = history.map((m) => ({ role: m.role, content: m.content }));

  for (let round = 0; round <= MAX_TOOL_ROUNDS; round++) {
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 1500,
      system: systemPrompt(translation),
      tools: TOOLS as Anthropic.Tool[],
      tool_choice: round === MAX_TOOL_ROUNDS ? { type: 'none' } : { type: 'auto' },
      messages,
    });

    const toolUses = res.content.filter((b): b is Anthropic.ToolUseBlock => b.type === 'tool_use');
    if (res.stop_reason !== 'tool_use' || toolUses.length === 0) {
      const answer = res.content
        .filter((b): b is Anthropic.TextBlock => b.type === 'text')
        .map((b) => b.text)
        .join('\n')
        .trim();
      // Keep only citations the answer actually mentions.
      const used = [...cites.values()].filter((c) => answer.includes(c.ref.split(':')[0]));
      return { answer, citations: used };
    }

    messages.push({ role: 'assistant', content: res.content });
    const results: Anthropic.ToolResultBlockParam[] = [];
    for (const tu of toolUses) {
      let out: string;
      try {
        out = await runTool(tu.name, tu.input as Record<string, unknown>, translation, cites);
      } catch (err) {
        console.error('selah tool failed', err);
        out = 'The Bible lookup failed. Answer without quoting this passage.';
      }
      results.push({ type: 'tool_result', tool_use_id: tu.id, content: out });
    }
    messages.push({ role: 'user', content: results });
  }
  return { answer: 'Sorry, I couldn’t finish that answer. Please try asking again.', citations: [] };
}
