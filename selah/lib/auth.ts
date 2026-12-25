import 'server-only';
import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { magicLink, oneTap } from 'better-auth/plugins';
import { headers } from 'next/headers';
import { DB_NAME, mongoClient } from './db';
import { sendMagicLinkEmail } from './email';

/**
 * Sign-in: Google (button + One Tap) and passwordless email links.
 * Users, sessions and accounts live in the same MongoDB as the Bible text.
 * Created lazily so `next build` works without secrets.
 */
function createAuth() {
  return betterAuth({
    appName: 'Selah',
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    database: mongodbAdapter(mongoClient().db(DB_NAME())),
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID ?? '',
        clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
        prompt: 'select_account',
      },
    },
    account: {
      // Someone who first signed in by email and later taps "Continue with Google"
      // with the same address lands in the same account.
      accountLinking: { enabled: true, trustedProviders: ['google'] },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 60, // 60 days
      updateAge: 60 * 60 * 24,
      cookieCache: { enabled: true, maxAge: 5 * 60 },
    },
    plugins: [
      magicLink({
        expiresIn: 60 * 15,
        sendMagicLink: async ({ email, url }) => sendMagicLinkEmail(email, url),
      }),
      oneTap(),
    ],
  });
}

type Auth = ReturnType<typeof createAuth>;
const g = globalThis as unknown as { _selahAuth?: Auth };

export function getAuth(): Auth {
  if (!g._selahAuth) g._selahAuth = createAuth();
  return g._selahAuth;
}

export type SessionUser = { id: string; name: string; email: string; image?: string | null };

/** The signed-in user for this request, or null. */
export async function currentUser(): Promise<SessionUser | null> {
  if (!process.env.MONGODB_URI || !process.env.BETTER_AUTH_SECRET) return null;
  try {
    const session = await getAuth().api.getSession({ headers: headers() });
    return (session?.user as SessionUser | undefined) ?? null;
  } catch (err) {
    console.error('session lookup failed', err);
    return null;
  }
}
