import { toNextJsHandler } from 'better-auth/next-js';
import { getAuth } from '@/lib/auth';
import { accountsReady } from '@/lib/db';

export const dynamic = 'force-dynamic';

const ready = accountsReady;
const off = () => Response.json({ error: 'Accounts are not set up yet.' }, { status: 503 });

export async function GET(req: Request) {
  return ready() ? toNextJsHandler(getAuth()).GET(req) : off();
}
export async function POST(req: Request) {
  return ready() ? toNextJsHandler(getAuth()).POST(req) : off();
}
