import { createHash } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { DATED, SUGGESTIONS } from '@/content/ai';
import { AI_FREE, AI_PLUS } from '@/content/membership';
import { currentUser } from '@/lib/auth';
import { fromIso, today } from '@/lib/church-year';
import { accountsReady, sql } from '@/lib/db';
import { subFor } from '@/lib/membership';
import { askSelah, type ChatMessage } from '@/lib/selah-ai';
import { toTranslation } from '@/lib/translations';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const no = (status: number, error: string) => Response.json({ error }, { status });

/** Answers as a stream of lines: {"t":"words"}, {"x":1} to start over, then {"done":{…}} or {"error":"…"}. */
export async function POST(req: NextRequest) {
  if (!accountsReady() || !process.env.ANTHROPIC_API_KEY) return no(503, 'Selah AI isn’t switched on yet.');
  const user = await currentUser();
  if (!user) return no(401, 'signin');

  let body: { messages?: ChatMessage[]; translation?: string; day?: string };
  try { body = await req.json(); } catch { return no(400, 'Bad request'); }

  // The last 8 turns, trimmed, starting and ending with the reader.
  const history = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-8)
    .map((m) => ({ role: m.role, content: m.content.slice(0, m.role === 'user' ? 1000 : 4000) }));
  while (history.length && history[0].role !== 'user') history.shift();
  if (!history.length || history.at(-1)!.role !== 'user') return no(400, 'Ask a question first.');

  const t = toTranslation(body.translation), now = today();
  // The reader's own date, as long as it is within a day of ours.
  const theirs = /^\d{4}-\d\d-\d\d$/.test(body.day ?? '') ? fromIso(body.day!) : now, day = Math.abs(theirs - now) <= 1 ? theirs : now;

  // The suggested questions are the same for everyone, so one good answer serves them all for two weeks. Nothing a person typed is ever kept.
  const q = history[0].content, shared = history.length === 1 && SUGGESTIONS.includes(q) && !DATED.includes(q);
  const id = createHash('sha256').update(`2|${t}|${q}`).digest('hex');
  if (shared) {
    const [hit] = await sql<{ answer: object }>(`select answer from ai_answers where id = $1 and at > now() - interval '14 days'`, [id]).catch(() => []);
    if (hit) return Response.json({ done: hit.answer });
  }

  const limit = (await subFor(user)) ? AI_PLUS : AI_FREE;
  const [{ n: used }] = await sql<{ n: number }>('insert into ai_usage as u (user_id, day, n) values ($1, current_date, 1) on conflict (user_id, day) do update set n = u.n + 1 returning n', [user.id]);
  const giveBack = () => sql('update ai_usage set n = greatest(n - 1, 0) where user_id = $1 and day = current_date', [user.id]).catch(() => {});
  if (used > limit) {
    await giveBack();
    return no(429, `You’ve asked ${limit} questions today. Your allowance resets tomorrow.${limit === AI_FREE ? ` Selah Plus members can ask ${AI_PLUS} a day.` : ''}`);
  }

  const enc = new TextEncoder();
  return new Response(
    new ReadableStream({
      async start(c) {
        const send = (x: object) => { try { c.enqueue(enc.encode(JSON.stringify(x) + '\n')); } catch {} };
        try {
          const r = await askSelah(history, t, day, (s) => send(s === null ? { x: 1 } : { t: s }));
          if (shared && r.answer) await sql('insert into ai_answers (id, answer) values ($1, $2) on conflict (id) do update set answer = excluded.answer, at = now()', [id, JSON.stringify(r)]).catch(() => {});
          send({ done: { ...r, remaining: Math.max(0, limit - used) } });
        } catch (err) {
          console.error('selah ai failed', err);
          await giveBack();
          send({ error: 'Selah AI is unavailable right now. Please try again in a moment.' });
        }
        try { c.close(); } catch {}
      },
    }),
    { headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' } },
  );
}
