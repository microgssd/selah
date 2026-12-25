/** The Android app and the support link. Set these in your environment; see README.md. */
export const APK_URL = process.env.NEXT_PUBLIC_APK_URL || '/app/selah.apk';
export const PLAY_URL = process.env.NEXT_PUBLIC_PLAY_URL || '';
export const PAYPAL_URL = process.env.NEXT_PUBLIC_PAYPAL_URL || '';
/** paypal.me links can carry an amount. Donate-button links ask for it on PayPal's own page. */
export const payLink = (usd?: number) => (/^https:\/\/(www\.)?paypal\.me\/[^/]+\/?$/i.test(PAYPAL_URL) && usd ? `${PAYPAL_URL.replace(/\/$/, '')}/${usd}USD` : PAYPAL_URL);
export const canPickAmount = () => !PAYPAL_URL || payLink(1) !== PAYPAL_URL;

export const APP_WHY: { name: string; line: string; symbol: 'bell' | 'book' | 'moon' | 'flame' | 'hands' | 'spark' }[] = [
  { name: 'Reminders that reach you', line: 'A gentle nudge at the times you choose, even when Selah is closed.', symbol: 'bell' },
  { name: 'The whole Bible offline', line: 'All three translations live on your phone. No signal needed.', symbol: 'book' },
  { name: 'Prayers that keep playing', line: 'Turn the screen off and rest. The voice, the rain and the timer go on.', symbol: 'moon' },
  { name: 'Your place, everywhere', line: 'Sign in once and your streak, highlights and prayers follow you.', symbol: 'flame' },
];
