'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { makePass, useSession } from '@/lib/auth-client';
import { refreshMember } from '@/lib/member';
import { query } from '@/lib/platform';
import SignInForm from './SignInForm';
import Symbol from './Symbol';

const KEEP: [React.ComponentProps<typeof Symbol>['s'], string, string][] = [
  ['flame', 'Your streak', 'Every day you pray lights a stone.'],
  ['book', 'Your Bible', 'Highlights, notes and the chapters you have read.'],
  ['hands', 'Your prayers', 'Who you are praying for, and what God has answered.'],
];
/** Only pages of this site may be opened after signing in. */
const inside = (p: string | null) => (p && /^\/(?![/\\])[\w\-./?=&%]*$/.test(p) ? p : '/account');

export default function Login() {
  const router = useRouter(), { data, isPending } = useSession();
  const [to, setTo] = useState('/account'), [app, setApp] = useState(''), [stuck, setStuck] = useState('');
  const sent = useRef(false);
  useEffect(() => {
    setTo(inside(query('next')));
    const a = query('app'); // set when the Android app opened this page
    if (a && /^[\w-]{8,64}$/.test(a)) setApp(a);
  }, []);
  // Hands the finished sign-in back to the app that asked for it.
  const back = async () => {
    setStuck('');
    const token = await makePass().catch(() => null);
    if (!token) return setStuck('We couldn’t return you to the app. Please try again.');
    location.href = `intent://signin?token=${encodeURIComponent(token)}&state=${encodeURIComponent(app)}#Intent;scheme=selah;package=app.selah;end`;
  };
  useEffect(() => { if (app && data?.user && !sent.current) { sent.current = true; back(); } }); // eslint-disable-line react-hooks/exhaustive-deps
  const user = data?.user;
  return (
    <div className="login">
      <div className="login-art">
        <Symbol s="sunrise" size={230} />
        <h1>{user ? `Welcome${user.name ? `, ${user.name.split(' ')[0]}` : ''}.` : 'Keep your place with God.'}</h1>
        <ul>{KEEP.map(([s, n, l]) => <li key={n}><Symbol s={s} size={52} /><span><b>{n}</b>{l}</span></li>)}</ul>
      </div>
      <div className="login-form">
        {isPending ? <div style={{ minHeight: 320 }} aria-busy="true" /> : user ? (
          <div className="signin-body">
            <h2>You’re signed in</h2>
            <p className="signin-sub">{user.email}</p>
            {app ? <><button type="button" className="btn btn-primary" onClick={back}>Go back to the Selah app</button>{stuck && <p className="signin-error" role="alert">{stuck}</p>}</> : <Link className="btn btn-primary" href={to}>{to === '/account' ? 'See my progress' : 'Continue'}</Link>}
          </div>
        ) : (
          <div className="signin-body">
            <h2>Sign in or join</h2>
            <p className="signin-sub">It’s free. The same account works here and in the app.</p>
            <SignInForm next={() => (app ? `/login?app=${app}` : to)} onDone={() => { refreshMember(); if (!app) router.push(to); }} />
            <p className="signin-fine">No password needed. New here? This creates your account. By signing in you agree to the <Link href="/terms">terms</Link> and <Link href="/privacy">privacy policy</Link>.</p>
          </div>
        )}
      </div>
    </div>
  );
}
