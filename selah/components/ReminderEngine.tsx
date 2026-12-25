'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { today } from '@/lib/church-year';
import { dueAt, useReminders } from '@/lib/reminders';
import { CloseIcon } from './icons';
import Symbol from './Symbol';

/** Two soft bell notes, made in the browser. */
export function chime() {
  try {
    const A = window.AudioContext, c = new A();
    [[523.25, 0], [783.99, 0.5]].forEach(([f, at]) => {
      [1, 2.76].forEach((k, i) => {
        const o = c.createOscillator(), g = c.createGain();
        o.frequency.value = f * k;
        g.gain.setValueAtTime(0, c.currentTime + at);
        g.gain.linearRampToValueAtTime(i ? 0.04 : 0.16, c.currentTime + at + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + at + 2.4);
        o.connect(g).connect(c.destination);
        o.start(c.currentTime + at);
        o.stop(c.currentTime + at + 2.5);
      });
    });
    setTimeout(() => c.close(), 4000);
  } catch {}
}

/** Watches the clock while Selah is open in a tab and gives each reminder once. */
export default function ReminderEngine() {
  const [on, ready] = useReminders();
  const ref = useRef(on);
  ref.current = on;
  const [shown, setShown] = useState<{ id: string; title: string; body: string; href: string } | null>(null);

  useEffect(() => {
    if (!ready) return;
    const tick = () => {
      const now = new Date(), day = today(now);
      for (const d of dueAt(ref.current, now, day)) {
        const k = `selah:fired:${d.id}`;
        try {
          if (localStorage.getItem(k) === String(day)) continue; // another tab may have shown it
          localStorage.setItem(k, String(day));
        } catch {}
        setShown(d);
        chime();
        if (typeof Notification !== 'undefined' && Notification.permission === 'granted' && document.hidden) {
          try {
            const n = new Notification(d.title, { body: d.body, icon: '/icon.svg', tag: d.id });
            n.onclick = () => { window.focus(); window.location.href = d.href; };
          } catch {}
        }
      }
    };
    tick();
    const i = setInterval(tick, 15_000);
    return () => clearInterval(i);
  }, [ready]);

  if (!shown) return null;
  return (
    <div className="nudge" role="status">
      <Symbol s="bell" size={48} />
      <div><b>{shown.title}</b><p>{shown.body}</p><Link href={shown.href} onClick={() => setShown(null)}>Open</Link></div>
      <button type="button" className="icon-btn" aria-label="Dismiss" onClick={() => setShown(null)}><CloseIcon /></button>
    </div>
  );
}
