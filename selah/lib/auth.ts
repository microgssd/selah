import 'server-only';
import { betterAuth } from 'better-auth';
import { APIError } from 'better-auth/api';
import { emailOTP, oneTap, oneTimeToken } from 'better-auth/plugins';
import { headers } from 'next/headers';
import { accountsReady, pool, sql } from './db';
import { sendCodeEmail } from './email';

/**
 * Sign-in: Google (button and One Tap) and a six-digit code by email. No passwords.
 * Made on first use, so `next build` works without secrets. The tables are in database/setup.sql.
 */
function createAuth() {
  return betterAuth({
    appName: 'Selah',
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    database: pool(),
    socialProviders: process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET, prompt: 'select_account' } }
      : {},
    user: {
      modelName: 'app_users',
      deleteUser: {
        enabled: true,
        beforeDelete: async (user) => {
          const live = await sql(`select 1 from memberships where user_id = $1 and status in ('active', 'trialing', 'past_due') and until > $2`, [user.id, Date.now()]);
          if (live.length) throw new APIError('BAD_REQUEST', { message: 'Please cancel your membership first, so you are not charged again. Then you can delete your account.' });
          await sql('delete from memberships where user_id = $1', [user.id]);
        },
      },
    },
    // Someone who first signed in by email and later chooses Google with the same address lands in the same account.
    account: { modelName: 'app_accounts', accountLinking: { enabled: true, trustedProviders: ['google'] } },
    verification: { modelName: 'app_verifications' },
    // Counted in the database, because a hosted site runs in many short-lived copies.
    rateLimit: { storage: 'database', modelName: 'app_rate_limits', customRules: { '/email-otp/send-verification-otp': { window: 60, max: 4 }, '/sign-in/email-otp': { window: 60, max: 8 } } },
    session: { modelName: 'app_sessions', expiresIn: 60 * 60 * 24 * 60, updateAge: 60 * 60 * 24, cookieCache: { enabled: true, maxAge: 5 * 60 } },
    plugins: [
      emailOTP({ otpLength: 6, expiresIn: 60 * 10, allowedAttempts: 4, storeOTP: 'hashed', sendVerificationOTP: async ({ email, otp }) => sendCodeEmail(email, otp) }),
      oneTap(),
      oneTimeToken({ expiresIn: 2, storeToken: 'hashed' }), // passes a Google sign-in from the browser to the Android app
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
  if (!accountsReady()) return null;
  try {
    const session = await getAuth().api.getSession({ headers: headers() });
    return (session?.user as SessionUser | undefined) ?? null;
  } catch (err) {
    console.error('session lookup failed', err);
    return null;
  }
}
