'use client';

import { useState } from 'react';
import { refClip, sleepFree } from '@/content/membership';
import { SLEEPS, type Sleep } from '@/content/sleep';
import { askToJoin, useMember } from '@/lib/member';
import { chooseBed, usePlayer, type Bed } from '@/lib/player';
import { loadSleep, MemberOnly } from '@/lib/platform';
import Passage from './Passage';
import { Play } from './Player';
import Symbol from './Symbol';

const free = (s: Sleep) => (s.psalm ? s.free : sleepFree(s.id));
function Row({ s }: { s: Sleep }) {
  const me = useMember();
  const [text, setText] = useState<string[] | null>(null), [open, setOpen] = useState(false);
  const p = usePlayer();
  const read = async () => {
    if (open) return setOpen(false);
    if (!me.member && !free(s) && !s.psalm) return askToJoin(s.name);
    if (!s.psalm && !text) { try { setText(await loadSleep(s.id)); } catch (e) { if (e instanceof MemberOnly) askToJoin(s.name); return; } }
    setOpen(true);
  };
  return (
    <li>
      <Symbol s={s.symbol} size={76} />
      <div><h3>{s.name}</h3><p>{s.line}</p></div>
      <div className="row"><Play track={{ id: `night-${s.id}`, title: s.name, href: '/sleep', clips: [s.psalm ? refClip(s.psalm) : s.id], bed: p.bed === 'none' ? 'rain' : p.bed, night: true }} className="btn btn-sun" label="Play" /><button type="button" className="btn btn-line" onClick={read} aria-expanded={open}>{open ? 'Close' : 'Read'}</button></div>
      {open && <div className="sleep-text">{s.psalm ? <Passage r={s.psalm} /> : text?.map((x) => <p key={x}>{x}</p>)}</div>}
    </li>
  );
}
const BEDS: [Bed, string][] = [['rain', 'Rain'], ['sea', 'Slow sea'], ['pad', 'Soft chords'], ['none', 'Voice only']];
export default function SleepList() {
  const p = usePlayer();
  return (
    <>
      <div className="sleep-bed"><span id="bed-l">Behind the voice</span><div className="seg" role="group" aria-labelledby="bed-l">{BEDS.map(([b, n]) => <button key={b} type="button" aria-pressed={p.bed === b} onClick={() => chooseBed(b)}>{n}</button>)}</div></div>
      <h2>Bedtime stories</h2>
      <ul className="sleep-list">{SLEEPS.filter((s) => !s.psalm).map((s) => <Row key={s.id} s={s} />)}</ul>
      <h2>Night psalms</h2>
      <ul className="sleep-list">{SLEEPS.filter((s) => s.psalm).map((s) => <Row key={s.id} s={s} />)}</ul>
    </>
  );
}
