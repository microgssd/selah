import { NextResponse, type NextRequest } from 'next/server';
import { currentUser } from '@/lib/auth';
import { AI_FREE, AI_PLUS } from '@/content/membership';
import { getDb } from '@/lib/db';
import { subFor } from '@/lib/membership';
import { askSelah, type ChatMessage } from '@/lib/selah-ai';
import { toTranslation } from '@/lib/translations';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;


export async function POST(req: NextRequest) {
  if (!process.env.MONGODB_URI || !process.env.BETTER_AUTH_SECRET || !process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: 'Selah AI isn’t switched on yet.' }, { status: 503 });
  }
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: 'signin' }, { status: 401 });

  let body: { messages?: ChatMessage[]; translation?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }

  // Last 8 turns, trimmed, alternating roles, ending with the user's question.
  const history = (body.messages ?? [])
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-8)
    .map((m) => ({ role: m.role, content: m.content.slice(0, m.role === 'user' ? 1000 : 4000) }));
  while (history.length && history[0].role !== 'user') history.shift();
  if (!history.length || history.at(-1)!.role !== 'user') {
    return NextResponse.json({ error: 'Ask a question first.' }, { status: 400 });
  }

  // Daily question allowance: more for members.
  const DAILY_LIMIT = (await subFor(user)) ? AI_PLUS : AI_FREE;
  const db = await getDb();
  const day = new Date().toISOString().slice(0, 10);
  const usage = db.collection<{ _id: string; userId: string; day: string; n: number }>('ai_usage');
  const doc = await usage.findOneAndUpdate(
    { _id: `${user.id}:${day}` },
    { $inc: { n: 1 }, $setOnInsert: { userId: user.id, day } },
    { upsert: true, returnDocument: 'after' },
  );
  const used = doc?.n ?? 1;
  if (used > DAILY_LIMIT) {
    await usage.updateOne({ _id: `${user.id}:${day}` }, { $inc: { n: -1 } });
    return NextResponse.json(
      { error: `You’ve asked ${DAILY_LIMIT} questions today. Your allowance resets tomorrow.${DAILY_LIMIT === AI_FREE ? ` Selah Plus members can ask ${AI_PLUS} a day.` : ''}` },
      { status: 429 },
    );
  }

  try {
    const result = await askSelah(history, toTranslation(body.translation));
    return NextResponse.json({ ...result, remaining: Math.max(0, DAILY_LIMIT - used) });
  } catch (err) {
    console.error('selah ai failed', err);
    await usage.updateOne({ _id: `${user.id}:${day}` }, { $inc: { n: -1 } });
    return NextResponse.json({ error: 'Selah AI is unavailable right now. Please try again in a moment.' }, { status: 502 });
  }
}
