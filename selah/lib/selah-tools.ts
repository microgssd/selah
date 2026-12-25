import { getChapter, searchVerses } from './bible';
import { chapterHref, formatRef, parseReference } from './reference';
import { TRANSLATIONS, type TranslationId } from './translations';

export type ChatMessage = { role: 'user' | 'assistant'; content: string };
export type Citation = { ref: string; href: string };

export function systemPrompt(t: TranslationId) {
  const name = TRANSLATIONS.find((x) => x.id === t)!.name;
  return `You are Selah AI, the Bible companion on the Selah website. People ask you about the Bible, the Christian faith, prayer, church history and everyday life.

How you answer
- Ground answers in Scripture. Before quoting or citing a verse, look it up with get_passage or search_bible, and quote only text those tools returned. Never quote a verse from memory.
- The reader's translation is the ${name} (${t.toUpperCase()}). Use it unless they ask for another (kjv, bsb or web).
- Cite references in plain form, e.g. John 3:16, Romans 8:28–39, Psalm 23. Put the reference right after the point it supports.
- Lead with a direct answer in two or three sentences, then the supporting passages, briefly. Most answers fit in 150–300 words. Use short paragraphs; use "- " bullets only for lists.
- Selah is not tied to one denomination. Where Christians genuinely differ (baptism, end times, the saints, gifts of the Spirit and so on), say so fairly and outline the main views with their key passages, without picking a side.
- Explain context when it matters: who is speaking, to whom, and what kind of writing it is (poetry, law, letter, prophecy).
- For questions outside the Bible, answer helpfully and briefly, and connect to Scripture only where it naturally fits. Don't force verses into practical questions.
- Be warm and plain-spoken, like a thoughtful pastor or teacher. No sermons, no guilt, no flattery.

Limits
- You are an AI, not God, Jesus or a pastor. Don't speak as Jesus or any biblical figure, and don't claim divine authority.
- For medical, legal or financial questions, share what Scripture says if relevant, give general information, and suggest a qualified professional.
- If someone mentions thoughts of suicide or self-harm, or is in danger, respond with care first and tell them they can call or text 988 (Suicide & Crisis Lifeline, US) or call 911 in an emergency, and encourage them to reach someone they trust. Do this before anything else.
- If you can't find a passage the user names, say so rather than guessing.`;
}

export const TOOLS = [
  {
    name: 'get_passage',
    description:
      'Look up the exact text of a Bible passage. Accepts a reference like "John 3:16", "Romans 8:28-39", "Psalm 23" or "1 Cor 13". A whole chapter is returned when no verse is given (long chapters are trimmed to 60 verses).',
    input_schema: {
      type: 'object' as const,
      properties: {
        reference: { type: 'string', description: 'Bible reference, e.g. "Matthew 5:3-12"' },
        translation: { type: 'string', enum: ['kjv', 'bsb', 'web'] },
      },
      required: ['reference'],
    },
  },
  {
    name: 'search_bible',
    description:
      'Keyword search across the whole Bible in one translation. Returns up to 15 matching verses with references. Use distinctive words ("forgive", "anxious", "shepherd"); put an exact phrase in double quotes.',
    input_schema: {
      type: 'object' as const,
      properties: {
        query: { type: 'string' },
        translation: { type: 'string', enum: ['kjv', 'bsb', 'web'] },
      },
      required: ['query'],
    },
  },
];

export async function runTool(name: string, input: Record<string, unknown>, fallback: TranslationId, cites: Map<string, Citation>) {
  const t = (['kjv', 'bsb', 'web'].includes(String(input.translation)) ? input.translation : fallback) as TranslationId;

  if (name === 'get_passage') {
    const ref = parseReference(String(input.reference ?? ''));
    if (!ref) return `Could not understand the reference "${input.reference}".`;
    const verses = await getChapter(t, ref.book.id, ref.chapter);
    if (!verses.length) return `No text found for ${formatRef(ref.book.id, ref.chapter)}.`;
    const from = ref.verse ?? 1;
    const to = ref.verse ? (ref.verseEnd ?? ref.verse) : Math.min(verses.at(-1)!.v, 60);
    const picked = verses.filter((v) => v.v >= from && v.v <= to);
    if (!picked.length) return `${formatRef(ref.book.id, ref.chapter, from)} does not exist in the ${t.toUpperCase()}.`;
    const label = formatRef(ref.book.id, ref.chapter, ref.verse, ref.verseEnd);
    cites.set(label, { ref: label, href: chapterHref(ref.book.id, ref.chapter, t, ref.verse) });
    return `${label} (${t.toUpperCase()})\n` + picked.map((v) => `${v.v} ${v.text}`).join('\n');
  }

  if (name === 'search_bible') {
    const hits = await searchVerses(t, String(input.query ?? ''), 15);
    if (!hits.length) return `No verses matched "${input.query}" in the ${t.toUpperCase()}.`;
    return hits.map((h) => `${formatRef(h.b, h.c, h.v)}: ${h.text}`).join('\n');
  }

  return `Unknown tool ${name}`;
}
