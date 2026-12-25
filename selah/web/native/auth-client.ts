/** Email codes work inside the app. Google does not allow sign-in inside apps like this one, so it opens the phone's browser and comes back with a pass that works once. */
import { signOut as out, usePass } from 'real:auth';
import { native } from './platform';

export * from 'real:auth';
declare const SITE_URL: string;
const KEY = 'selah:google-state';
export const googleSignIn = async (_next: string): Promise<string | null> => {
  const state = [...crypto.getRandomValues(new Uint8Array(18))].map((b) => b.toString(16).padStart(2, '0')).join('');
  localStorage.setItem(KEY, state);
  native?.open(`${SITE_URL}/login?app=${state}`);
  return null;
};
/** Only a pass that answers this phone's own request is accepted, so nobody can sign you in to their account. */
addEventListener('selah:pass', async (e) => {
  const { token, state } = (e as CustomEvent<{ token: string; state: string }>).detail, want = localStorage.getItem(KEY);
  localStorage.removeItem(KEY);
  if (!want || state !== want) return;
  const err = await usePass(token).catch(() => 'We couldn’t sign you in. Please try again.');
  if (err) window.dispatchEvent(new CustomEvent('selah:toast', { detail: err })); else { location.hash = '#account'; location.reload(); }
});
export const signOut = async () => { await out(); };
export function promptOneTap() {}
