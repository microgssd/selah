import { toNextJsHandler } from 'better-auth/next-js';
import { getAuth } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const ready = () => !!process.env.MONGODB_URI && !!process.env.BETTER_AUTH_SECRET;
const off = () => Response.json({ error: 'Accounts are not set up yet.' }, { status: 503 });

export async function GET(req: Request) {
  return ready() ? toNextJsHandler(getAuth()).GET(req) : off();
}
export async function POST(req: Request) {
  return ready() ? toNextJsHandler(getAuth()).POST(req) : off();
}
