'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { APK_URL, APP_WHY, PLAY_URL } from '@/content/app';
import { getApp, IS_APP } from '@/lib/platform';
import { CloseIcon } from './icons';
import Mark from './Mark';
import Symbol from './Symbol';

const KEY = 'selah:app-strip', WAIT = 14 * 864e5;
const QUIET = ['/app', '/login']; // pages where the message would be in the way

export const AndroidIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M4 17a8 8 0 0 1 16 0ZM7.200 4.200l1.700 2.900M16.800 4.200l-1.700 2.900" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" /><circle cx="8.700" cy="13.300" r="1" fill="var(--hole, #7B1424)" /><circle cx="15.300" cy="13.300" r="1" fill="var(--hole, #7B1424)" /></svg>;

/** The download button and the note about iPhone. Used wherever the app is mentioned. */
export function GetApp({ className = 'btn btn-primary' }: { className?: string }) {
  return (
    <div className="get-app">
      <button type="button" className={`${className} dl`} onClick={() => getApp(PLAY_URL || APK_URL)}><AndroidIcon />{PLAY_URL ? 'Get it on Google Play' : 'Download for Android'}</button>
      <span className="soon"><b>iPhone app</b> Coming soon</span>
    </div>
  );
}
/** One thin line above the page. Closing it hides it for two weeks. */
export function AppStrip() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => { try { setShow(Date.now() - Number(localStorage.getItem(KEY) || 0) > WAIT); } catch { setShow(true); } }, []);
  if (IS_APP || !show || QUIET.includes(path)) return null;
  return (
    <aside className="app-strip" aria-label="The Selah app">
      <Mark size={30} />
      <p><b>Selah is better in the app.</b><span> Offline, with reminders. iPhone coming soon.</span></p>
      <Link href="/app" className="btn btn-sun small">Get the app</Link>
      <button type="button" className="hbtn" aria-label="Hide this for two weeks" onClick={() => { setShow(false); try { localStorage.setItem(KEY, String(Date.now())); } catch {} }}><CloseIcon /></button>
    </aside>
  );
}
/** A phone drawn in the page: today's session, ready to begin. */
export function PhoneArt() {
  return (
    <div className="phone-art" aria-hidden="true">
      <div>
        <p className="pa-top"><Mark size={20} />Selah</p>
        <Symbol s="sunrise" size="78%" />
        <p className="pa-h">Good morning.</p>
        <p className="pa-c"><b>Today’s five minutes</b>Be still. Listen. Think. Pray.</p>
        <p className="pa-n"><Symbol s="bell" size={30} /><span><b>Evening prayer</b>Selah, now</span></p>
      </div>
    </div>
  );
}
/** The large message at the end of every page. */
export function AppBand() {
  const path = usePathname();
  if (IS_APP || QUIET.includes(path)) return null;
  return (
    <section className="app-band" aria-labelledby="app-band-h">
      <div className="wrap">
        <div>
          <h2 id="app-band-h">Better in the app</h2>
          <ul>{APP_WHY.slice(0, 3).map((x) => <li key={x.name}>{x.name}</li>)}</ul>
          <GetApp className="btn btn-sun" />
          <Link href="/app">See what it does</Link>
        </div>
        <PhoneArt />
      </div>
    </section>
  );
}
