'use client';

import { magicLinkClient, oneTapClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';

/** Set in next.config.mjs when the database and auth secret are present. */
export const ACCOUNTS = !!process.env.NEXT_PUBLIC_ACCOUNTS;
const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

export const authClient = createAuthClient({
  plugins: [
    magicLinkClient(),
    ...(googleClientId ? [oneTapClient({ clientId: googleClientId, promptOptions: { maxAttempts: 1 } })] : []),
  ],
});

type Session = { data: { user: { id: string; name: string; email: string; image?: string | null } } | null; isPending: boolean };
/** The signed-in user. Makes no requests at all until accounts are set up. */
export const useSession: () => Session = ACCOUNTS ? (authClient.useSession as unknown as () => Session) : () => ({ data: null, isPending: false });
export const signOut = () => authClient.signOut();

/** Opens the sign-in sheet from anywhere. */
export function openSignIn(reason?: string) {
  window.dispatchEvent(new CustomEvent('selah:signin', { detail: { reason } }));
}

/** Shows Google One Tap (the small "Continue as …" card) if it's configured. */
export function promptOneTap() {
  const client = authClient as unknown as { oneTap?: (opts?: object) => Promise<unknown> };
  if (!ACCOUNTS || !googleClientId || !client.oneTap) return;
  client.oneTap({ callbackURL: window.location.pathname + window.location.search }).catch(() => {});
}
