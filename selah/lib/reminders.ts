'use client';

import { HOURS, type Hour } from '@/content/prayers';
import { daysBetween } from '@/content/days';
import { fmt, iso, ymd, type Day } from './church-year';
import { useItems } from './store';

/** Saved as `rem:<id>`. `days` are weekdays (0 = Sunday); empty means every day. */
export type Reminder = { on: boolean; at: string; days?: number[] };
export type Def = { id: string; name: string; line: string; at: string; days?: number[]; href: string; body: string };

export const REMINDERS: Def[] = [
  { id: 'daily', name: 'The Daily Five', line: 'Five minutes with God, every day.', at: '07:15', href: '/today', body: 'Your five minutes are ready.' },
  ...HOURS.map((h) => ({ id: h.id, name: h.name, line: h.line, at: h.at, href: `/prayer/${h.id}`, body: h.line })),
  { id: 'reading', name: 'Bible reading', line: 'Your plan, or a chapter you choose.', at: '08:00', href: '/plans', body: 'Your reading for today is ready.' },
  { id: 'verse', name: 'Verse of the day', line: 'One verse to carry with you.', at: '09:00', href: '/', body: 'Today’s verse is waiting for you.' },
  { id: 'grace', name: 'Grace at dinner', line: 'Stop and give thanks before you eat.', at: '18:30', href: '/prayers/grace-before', body: 'Thank God for the food, and for whoever made it.' },
  { id: 'examen', name: 'Look back on the day', line: 'The daily examen.', at: '21:00', href: '/practices/daily-examen', body: 'Where did you notice God today?' },
  { id: 'church', name: 'Sunday worship', line: 'Sunday mornings only.', at: '08:30', days: [0], href: '/days', body: 'It’s Sunday. Go and be with your church today.' },
  { id: 'friday', name: 'Friday prayer', line: 'Remember the cross at three o’clock.', at: '15:00', days: [5], href: '/practices/stations-of-the-cross', body: 'At this hour Jesus gave himself for us.' },
  { id: 'holydays', name: 'Holy days', line: 'The evening before each feast and fast.', at: '18:00', href: '/days', body: '' },
];

export function useReminders(): [Record<string, Reminder>, boolean] {
  const [saved, ready] = useItems<Reminder>('rem:');
  const out: Record<string, Reminder> = {};
  for (const d of REMINDERS) out[d.id] = saved[d.id] ?? { on: false, at: d.at, days: d.days };
  return [out, ready];
}
/** The four prayer times, at the hours this person has chosen. */
export function useHours(): Hour[] {
  const [r] = useReminders();
  return HOURS.map((h) => ({ ...h, at: r[h.id].at }));
}
export const mins = (at: string) => Number(at.slice(0, 2)) * 60 + Number(at.slice(3, 5));
export const clock = (at: string) => {
  const h = Number(at.slice(0, 2));
  return `${h % 12 || 12}:${at.slice(3, 5)} ${h < 12 ? 'am' : 'pm'}`;
};

const esc = (s: string) => s.replace(/([\\;,])/g, '\\$1').replace(/\n/g, '\\n');
/** Builds a calendar file. Phone and computer calendars then do the reminding, even when Selah is closed. */
export function buildIcs(on: Record<string, Reminder>, from: Day, link: (path: string) => string): string {
  const d8 = (n: Day) => iso(n).replace(/-/g, '');
  const stamp = d8(from) + 'T000000Z';
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Selah//Reminders//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Selah'];
  for (const d of REMINDERS) {
    const r = on[d.id];
    if (!r?.on || d.id === 'holydays') continue;
    let n = from;
    while (d.days && !d.days.includes(ymd(n).w)) n++;
    const t = r.at.replace(':', '') + '00';
    L.push('BEGIN:VEVENT', `UID:${d.id}@selah`, `DTSTAMP:${stamp}`, `DTSTART:${d8(n)}T${t}`, 'DURATION:PT10M',
      d.days ? `RRULE:FREQ=WEEKLY;BYDAY=${d.days.map((w) => ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'][w]).join(',')}` : 'RRULE:FREQ=DAILY',
      `SUMMARY:${esc(d.name)}`, `DESCRIPTION:${esc(`${d.body} ${link(d.href)}`)}`, `URL:${link(d.href)}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(d.name)}`, 'TRIGGER:PT0S', 'END:VALARM', 'END:VEVENT');
  }
  if (on.holydays?.on)
    for (const { day, n } of daysBetween(from, from + 400))
      L.push('BEGIN:VEVENT', `UID:${day.slug}-${ymd(n).y}@selah`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d8(n)}`, `DTEND;VALUE=DATE:${d8(n + 1)}`, 'TRANSP:TRANSPARENT',
        `SUMMARY:${esc(day.name)}`, `DESCRIPTION:${esc(`${day.short} ${link(`/days/${day.slug}`)}`)}`,
        'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(`Tomorrow: ${day.name}`)}`, `TRIGGER:-PT${1440 - mins(on.holydays.at)}M`, 'END:VALARM', 'END:VEVENT');
  L.push('END:VCALENDAR');
  // Lines longer than 75 bytes must be folded.
  const enc = new TextEncoder();
  return L.map((line) => {
    let out = '', w = 0;
    for (const ch of line) { const b = enc.encode(ch).length; if (w + b > 73) { out += '\r\n '; w = 1; } out += ch; w += b; }
    return out;
  }).join('\r\n') + '\r\n';
}

/** What, if anything, is due at this minute. */
export function dueAt(on: Record<string, Reminder>, now: Date, day: Day): { id: string; title: string; body: string; href: string }[] {
  const m = now.getHours() * 60 + now.getMinutes();
  const out = [];
  for (const d of REMINDERS) {
    const r = on[d.id];
    if (!r?.on || mins(r.at) !== m || (d.days && !d.days.includes(now.getDay()))) continue;
    if (d.id === 'holydays') {
      for (const x of daysBetween(day + 1, day + 1)) out.push({ id: `${d.id}-${x.day.slug}`, title: `Tomorrow: ${x.day.name}`, body: x.day.short, href: `/days/${x.day.slug}` });
    } else out.push({ id: d.id, title: d.name, body: d.body, href: d.href });
  }
  return out;
}
export { fmt };
