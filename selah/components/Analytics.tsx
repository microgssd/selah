'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

const ID = /^G-[A-Z0-9]{4,20}$/.test(process.env.NEXT_PUBLIC_GA_ID ?? '') ? process.env.NEXT_PUBLIC_GA_ID! : '';
const KEY = 'selah:analytics'; // 'yes' or 'no', once someone has chosen
export const HAS_ANALYTICS = !!ID;
const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const choose = (v: 'yes' | 'no') => { try { localStorage.setItem(KEY, v); } catch {} };
/** Browsers can say "do not share my information" for their owner. In some US states that has legal force. */
const refused = () => (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
/** In Europe and the UK the law asks for a yes before any measuring starts. */
const mustAsk = () => /^(Europe\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)|Asia\/(Nicosia|Famagusta))/.test(Intl.DateTimeFormat().resolvedOptions().timeZone ?? '');

/** Google Analytics. Does nothing at all until NEXT_PUBLIC_GA_ID is set. Google's advertising features are switched off. */
export default function Analytics() {
  const [on, setOn] = useState(false), [ask, setAsk] = useState(false);
  useEffect(() => {
    if (!ID) return;
    const s = saved();
    if (s === 'no' || (refused() && s !== 'yes')) return;
    if (s === 'yes' || !mustAsk()) setOn(true); else setAsk(true);
  }, []);
  if (!ID) return null;
  const answer = (v: 'yes' | 'no') => { choose(v); setAsk(false); setOn(v === 'yes'); };
  return (
    <>
      {on && (
        <>
          <Script id="ga-start" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});gtag('js',new Date());gtag('config','${ID}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}</Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ID}`} strategy="afterInteractive" />
        </>
      )}
      {ask && (
        <section className="ga-ask" aria-label="Visit counts">
          <p><b>May we count your visit?</b> It helps us see which pages people use. No advertising, and never your prayers or questions.</p>
          <div className="row"><button type="button" className="btn btn-primary small" onClick={() => answer('yes')}>Yes</button><button type="button" className="btn btn-primary small" onClick={() => answer('no')}>No</button></div>
        </section>
      )}
    </>
  );
}

/** The choice on the privacy page. */
export function AnalyticsChoice() {
  const [now, setNow] = useState<boolean | null>(null);
  useEffect(() => { const s = saved(); setNow(s === 'yes' || (s !== 'no' && !refused() && !mustAsk())); }, []);
  if (!ID || now === null) return null;
  return <p><button type="button" className="btn btn-ghost small" onClick={() => { choose(now ? 'no' : 'yes'); location.reload(); }}>{now ? 'Stop counting my visits' : 'Allow counting my visits'}</button></p>;
}
