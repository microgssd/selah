'use client';

import { emailOTPClient, oneTapClient, oneTimeTokenClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';

/** Set in next.config.mjs when the database and auth secret are present. */
export const ACCOUNTS = !!process.env.NEXT_PUBLIC_ACCOUNTS;
export const GOOGLE = !!process.env.NEXT_PUBLIC_GOOGLE;
/** True only in the preview build, where no email is sent. */
export const DEMO = false;
const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

export const authClient = createAuthClient({
  plugins: [emailOTPClient(), oneTimeTokenClient(), ...(googleClientId ? [oneTapClient({ clientId: googleClientId, promptOptions: { maxAttempts: 1 } })] : [])],
});

export type User = { id: string; name: string; email: string; image?: string | null };
type Session = { data: { user: User } | null; isPending: boolean };
/** The signed-in user. Makes no requests at all until accounts are set up. */
export const useSession: () => Session = ACCOUNTS ? (authClient.useSession as unknown as () => Session) : () => ({ data: null, isPending: false });

type Result = Promise<string | null>; // null when it worked, otherwise words for the reader
const say = (e: { message?: string; status?: number } | null, or: string) => (!e ? null : e.status === 429 ? 'That was a lot of tries. Please wait a minute, then try again.' : e.message || or);
export const sendCode = async (email: string): Result => say((await authClient.emailOtp.sendVerificationOtp({ email, type: 'sign-in' })).error, 'We couldn’t send the code. Please try again.');
export const verifyCode = async (email: string, otp: string): Result => say((await authClient.signIn.emailOtp({ email, otp })).error, 'That code didn’t work. Please check it and try again.');
export const googleSignIn = async (next: string): Result => say((await authClient.signIn.social({ provider: 'google', callbackURL: next, errorCallbackURL: '/login' })).error, 'Google sign-in is not available right now.');
export const setName = async (name: string): Result => say((await authClient.updateUser({ name })).error, 'We couldn’t save your name.');
export const signOut = async () => { await authClient.signOut(); };
export const deleteAccount = async (): Result => {
  const { error } = await authClient.deleteUser();
  return error?.code === 'SESSION_EXPIRED' || error?.code === 'SESSION_NOT_FRESH' ? 'For your safety, please sign out, sign in again, and then delete your account.' : say(error, 'We couldn’t delete your account. Please try again.');
};
/** For the Android app: a pass that works once and lasts two minutes. */
export const makePass = async () => (await authClient.oneTimeToken.generate()).data?.token ?? null;
export const usePass = async (token: string): Result => say((await authClient.oneTimeToken.verify({ token })).error, 'That sign-in link is too old. Please try again.');

/** Opens the sign-in sheet from anywhere. */
export function openSignIn(reason?: string) { window.dispatchEvent(new CustomEvent('selah:signin', { detail: { reason } })); }

/** Shows Google One Tap (the small "Continue as …" card) if it's configured. */
export function promptOneTap() {
  const client = authClient as unknown as { oneTap?: (opts?: object) => Promise<unknown> };
  if (!ACCOUNTS || !googleClientId || !client.oneTap) return;
  client.oneTap({ callbackURL: window.location.pathname + window.location.search }).catch(() => {});
}
