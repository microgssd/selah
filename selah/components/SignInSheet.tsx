'use client';

import { useEffect, useState } from 'react';
import { refreshMember } from '@/lib/member';
import { here } from '@/lib/platform';
import Mark from './Mark';
import SignInForm from './SignInForm';
import { CloseIcon } from './icons';

/** Sign-in without leaving the page. Opened by openSignIn() from anywhere. */
export default function SignInSheet() {
  const [open, setOpen] = useState(false), [reason, setReason] = useState<string>();
  useEffect(() => {
    const show = (e: Event) => { setReason((e as CustomEvent).detail?.reason); setOpen(true); };
    window.addEventListener('selah:signin', show);
    return () => window.removeEventListener('selah:signin', show);
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open]);
  if (!open) return null;
  return (
    <div className="overlay" onClick={() => setOpen(false)}>
      <div className="sheet signin" role="dialog" aria-modal="true" aria-labelledby="signin-title" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-head"><span /><button className="icon-btn" type="button" onClick={() => setOpen(false)} aria-label="Close"><CloseIcon /></button></div>
        <div className="signin-body">
          <Mark size={76} />
          <h2 id="signin-title">Welcome to Selah</h2>
          <p className="signin-sub">{reason ?? 'Keep your highlights, plans, prayers and streak on every device.'}</p>
          <SignInForm next={here} onDone={() => { setOpen(false); refreshMember(); }} />
          <p className="signin-fine">No password needed. New here? This creates your free account.</p>
        </div>
      </div>
    </div>
  );
}
