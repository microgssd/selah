'use client';

import Link from 'next/link';
import { clock, mins, useHours } from '@/lib/reminders';
import { useNow } from '@/lib/store';
import { SYMBOLS } from './Symbol';

const at = (m: number, r: number): [number, number] => {
  const a = ((m - 720) / 1440) * 2 * Math.PI; // noon at the top, midnight at the bottom
  return [300 + r * Math.sin(a), 300 - r * Math.cos(a)];
};

/** The whole day on one ring: four prayer times, and the Selah sun moving through them. */
export default function Dial() {
  const now = useNow(20_000);
  const hours = useHours();
  const m = now ? now.getHours() * 60 + now.getMinutes() : 720;
  const next = hours.map((h) => ({ h, wait: (mins(h.at) - m + 1440) % 1440 })).sort((a, b) => a.wait - b.wait)[0];
  const [sx, sy] = at(m, 196);
  const w = next.wait;
  const wait = w === 0 ? 'now' : w < 60 ? `in ${w} min` : `in ${Math.floor(w / 60)} h ${w % 60 ? `${w % 60} min` : ''}`;

  return (
    <div className={`dial${now ? ' live' : ''}`}>
      <svg viewBox="0 0 600 600" role="img" aria-label={now ? `Next prayer: ${next.h.name} at ${clock(next.h.at)}` : 'Prayer times today'}>
        <defs><path id="dial-ring" d="M300 300m-279 0a279 279 0 1 1 558 0a279 279 0 1 1 -558 0" /></defs>
        <g className="dial-text"><text fontSize="17.5" fontWeight="500"><textPath href="#dial-ring" textLength="1738">From the rising of the sun unto the going down of the same the LORD’S name is to be praised. Psalm 113:3 — From the rising of the sun unto the going down of the same the LORD’S name is to be praised. Psalm 113:3 — </textPath></text></g>
        <circle className="dial-day" cx="300" cy="300" r="252" />
        <path className="dial-night" d="M48 300A252 252 0 0 0 552 300Z" />
        <circle className="dial-core" cx="300" cy="300" r="140" />
        <circle cx="300" cy="300" r="196" fill="none" stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
        {Array.from({ length: 24 }, (_, i) => { const [a, b] = at(i * 60, 244), [c, d] = at(i * 60, i % 6 ? 236 : 228); return <path key={i} d={`M${a} ${b}L${c} ${d}`} stroke={i > 6 && i < 18 ? '#7B1424' : '#F5C638'} strokeOpacity={i % 6 ? 0.45 : 1} strokeWidth="2.5" strokeLinecap="round" />; })}
        {hours.map((h) => {
          const [x, y] = at(mins(h.at), 196), on = now && h.id === next.h.id;
          return (
            <a key={h.id} href={`/prayer/${h.id}`} aria-label={`${h.name}, ${clock(h.at)}`}>
              <circle className={`dial-hour${on ? ' on' : ''}`} cx={x} cy={y} r="33" strokeWidth="2.5" />
              <g className="dial-sym" transform={`translate(${x - 20} ${y - 20}) scale(.4)`} dangerouslySetInnerHTML={{ __html: SYMBOLS[h.symbol] }} />
            </a>
          );
        })}
        {now && (
          <g className="dial-sun" transform={`translate(${sx} ${sy})`}>
            <circle r="26" fill="#F5C638" stroke="#7B1424" strokeWidth="4" />
            <path d="M-3.200-22H3.200L1.600-3.500H-1.600ZM-1.600-3.500H1.600L3.600 22H-3.600ZM-15-9 0-7 15-9V-3L0-5-15-3Z" fill="#7B1424" />
          </g>
        )}
      </svg>
      <div className="dial-mid" aria-live="off">
        <span>{now ? now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : ' '}</span>
        <Link href={`/prayer/${next.h.id}`}>{next.h.name}</Link>
        <span>{now ? wait : ' '}</span>
      </div>
    </div>
  );
}
