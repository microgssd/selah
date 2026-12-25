'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { canHear, useMember } from '@/lib/member';
import { chooseBed, clockOf, has, jump, minutes, play, seconds, seek, setRate, setSleep, stop, toggle, usePlayer, applyVoice, type Bed, type Track } from '@/lib/player';
import { toVoice, VOICES } from '@/content/voices';
import { useItem } from '@/lib/store';
import { CloseIcon } from './icons';

const PlayIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M8 5.500v13a.8.8 0 0 0 1.200.7l10.500-6.500a.8.8 0 0 0 0-1.400L9.200 4.800A.8.8 0 0 0 8 5.500Z" /></svg>;
const PauseIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6.500 5H10v14H6.500ZM14 5h3.500v14H14Z" /></svg>;
export const LockIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><rect x="5" y="11" width="14" height="9.500" rx="2.500" fill="currentColor" stroke="none" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>;

/** A play button for any recording. Shows its length, or a small lock for members' recordings. */
export function Play({ track, label = 'Listen', className = 'btn btn-primary', big = false }: { track: Track; label?: string; className?: string; big?: boolean }) {
  const p = usePlayer();
  useMember();
  if (!track.clips.every(has)) return null;
  const on = p.track?.id === track.id, locked = !track.clips.every(canHear), going = on && (p.playing || p.loading);
  return (
    <button type="button" className={`play ${className}${big ? ' big' : ''}`} onClick={() => play(track)} aria-label={`${going ? 'Pause' : label}: ${track.title}${locked ? ', part of Selah Plus' : ''}`}>
      <i>{going ? <PauseIcon /> : locked ? <LockIcon /> : <PlayIcon />}</i><span>{going ? 'Pause' : label}</span><small>{minutes(seconds(track.clips))}</small>
    </button>
  );
}

const BEDS: [Bed, string][] = [['none', 'Voice only'], ['pad', 'Soft chords'], ['rain', 'Rain'], ['sea', 'Slow sea']];
const RATES = [0.8, 1, 1.2, 1.5];

export default function Player() {
  const p = usePlayer(), t = p.track;
  const [voice, setVoice, ready] = useItem<string>('set:voice', 'anna');
  useEffect(() => { if (ready) applyVoice(voice); }, [voice, ready]);
  useEffect(() => { document.documentElement.toggleAttribute('data-player', !!t); }, [t]);
  if (!t) return null;
  const all = seconds(t.clips), left = p.sleepAt ? Math.max(1, Math.round((p.sleepAt - Date.now()) / 60_000)) : 0;
  return (
    <section className="player" aria-label="Now playing">
      <div className="player-in">
        <button type="button" className="player-go" onClick={toggle} aria-label={p.playing ? 'Pause' : 'Play'}>{p.playing || p.loading ? <PauseIcon /> : <PlayIcon />}</button>
        <div className="player-mid">
          <p><Link href={t.href}>{t.title}</Link><span>{p.error || `${clockOf(Math.min(p.at, all))} / ${clockOf(all)}`}</span></p>
          <input type="range" min={0} max={Math.round(all)} value={Math.round(Math.min(p.at, all))} onChange={(e) => seek(Number(e.target.value))} aria-label="Place in the recording" aria-valuetext={`${clockOf(p.at)} of ${clockOf(all)}`} style={{ ['--p' as string]: `${(Math.min(p.at, all) / Math.max(1, all)) * 100}%` }} />
        </div>
        <div className="player-more">
          <button type="button" onClick={() => jump(-15)} aria-label="Back 15 seconds">-15</button>
          <button type="button" onClick={() => jump(15)} aria-label="Forward 15 seconds">+15</button>
          <button type="button" onClick={() => setRate(RATES[(RATES.indexOf(p.rate) + 1) % RATES.length])} aria-label={`Speed ${p.rate}. Change speed`}>{p.rate}x</button>
          <label><span className="sr-only">Voice</span><select id="player-voice" value={toVoice(voice)} onChange={(e) => setVoice(e.target.value)}>{VOICES.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}</select></label>
          <label><span className="sr-only">Background sound</span><select id="player-bed" value={p.bed} onChange={(e) => chooseBed(e.target.value as Bed)}>{BEDS.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select></label>
          <label><span className="sr-only">Sleep timer</span><select id="player-sleep" value={p.sleepAt ? 'on' : '0'} onChange={(e) => setSleep(Number(e.target.value))}>{p.sleepAt && <option value="on">{left} min left</option>}<option value="0">No timer</option>{[10, 20, 30, 45, 60].map((m) => <option key={m} value={m}>Stop in {m} min</option>)}</select></label>
        </div>
        <button type="button" className="player-x" onClick={stop} aria-label="Stop and close"><CloseIcon /></button>
      </div>
    </section>
  );
}
