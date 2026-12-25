'use client';

import { useRef, useState } from 'react';
import { ACCOUNTS, DEMO, GOOGLE, googleSignIn, sendCode, verifyCode } from '@/lib/auth-client';

const GoogleLogo = () => (
  <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

/** Google, or an email address and the six numbers we send to it. New people get an account the first time. */
export default function SignInForm({ onDone, next }: { onDone: () => void; next: () => string }) {
  const [email, setEmail] = useState(''), [code, setCode] = useState('');
  const [step, setStep] = useState<'email' | 'code'>('email'), [busy, setBusy] = useState(false), [error, setError] = useState(''), [again, setAgain] = useState(false);
  const box = useRef<HTMLInputElement>(null);
  const run = async (f: () => Promise<string | null>, then?: () => void) => {
    setBusy(true); setError('');
    const e = await f().catch(() => 'We couldn’t reach Selah. Check your connection and try again.');
    setBusy(false);
    if (e) setError(e); else then?.();
  };
  const send = () => run(() => sendCode(email.trim()), () => { setStep('code'); setCode(''); setTimeout(() => box.current?.focus(), 30); });
  const check = (c: string) => run(() => verifyCode(email.trim(), c), onDone);

  if (!ACCOUNTS) return <div className="signin-sent" role="status"><p><b>Accounts open soon.</b></p><p>Everything you save stays on this device until then.</p></div>;
  if (step === 'code')
    return (
      <form className="email-form" onSubmit={(e) => { e.preventDefault(); if (code.length === 6) check(code); }}>
        <label htmlFor="signin-code">Enter the six numbers we sent to {email}</label>
        <input ref={box} id="signin-code" className="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="[0-9]{6}" placeholder="000000" value={code} disabled={busy}
          onChange={(e) => { const c = e.target.value.replace(/\D/g, '').slice(0, 6); setCode(c); if (c.length === 6 && !busy) check(c); }} />
        {DEMO && <p className="hint">This is a preview, so no email is sent. Any six numbers will work.</p>}
        {error && <p className="signin-error" role="alert">{error}</p>}
        <button className="btn btn-primary" type="submit" disabled={busy || code.length < 6}>{busy ? 'Checking' : 'Sign in'}</button>
        <div className="row code-more"><button type="button" className="back-link" onClick={() => { setStep('email'); setError(''); setAgain(false); }}>Change email</button><button type="button" className="back-link" disabled={busy} onClick={() => { setAgain(true); send(); }}>{again ? 'Sent again' : 'Send a new code'}</button></div>
      </form>
    );
  return (
    <>
      {GOOGLE && <><button type="button" className="google-btn" disabled={busy} onClick={() => run(() => googleSignIn(next()), DEMO ? onDone : undefined)}><GoogleLogo />Continue with Google</button><div className="or"><span>or</span></div></>}
      <form className="email-form" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <label htmlFor="signin-email">Email address</label>
        <input id="signin-email" type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        {error && <p className="signin-error" role="alert">{error}</p>}
        <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? 'Sending' : 'Email me a code'}</button>
      </form>
    </>
  );
}
