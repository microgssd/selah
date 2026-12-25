import { useEffect } from 'react';
import { daysBetween } from '@/content/days';
import { iso, today } from '@/lib/church-year';
import { stop, toggle, usePlayer } from '@/lib/player';
import { REMINDERS, useReminders } from '@/lib/reminders';
import { go } from '../nav';

type N = { schedule(json: string): void; playing(title: string, on: boolean): void; quiet(): void };
const native = () => (window as unknown as { SelahNative?: N }).SelahNative;

/** Keeps the phone informed: which reminders to give, and what is playing. */
export default function Bridge() {
  const [on, ready] = useReminders(), p = usePlayer(), json = JSON.stringify(on);
  useEffect(() => {
    if (!ready) return;
    const t = today(), list = REMINDERS.filter((d) => on[d.id]?.on).flatMap<{ id: string; at: string; date?: string; days?: number[]; title: string; body: string; href: string }>((d) =>
      d.id === 'holydays'
        ? daysBetween(t + 1, t + 370).map((x) => ({ id: `holy-${x.day.slug}`, at: on[d.id].at, date: iso(x.n - 1), title: `Tomorrow: ${x.day.name}`, body: x.day.short, href: `/days/${x.day.slug}` }))
        : [{ id: d.id, at: on[d.id].at, days: d.days, title: d.name, body: d.body, href: d.href }]);
    native()?.schedule(JSON.stringify(list));
  }, [json, ready]); // eslint-disable-line react-hooks/exhaustive-deps
  const title = p.track?.title ?? '', live = p.playing || p.loading;
  useEffect(() => { if (title) native()?.playing(title, live); else native()?.quiet(); }, [title, live]);
  useEffect(() => {
    const open = (e: Event) => { const h = String((e as CustomEvent).detail); if (/^\/[\w/-]*$/.test(h)) go(h); };
    addEventListener('selah:open', open); addEventListener('selah:toggle', toggle); addEventListener('selah:stop', stop);
    return () => { removeEventListener('selah:open', open); removeEventListener('selah:toggle', toggle); removeEventListener('selah:stop', stop); };
  }, []);
  return null;
}
