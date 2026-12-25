'use client';

import { VOICES, toVoice } from '@/content/voices';
import { play, stop, usePlayer, applyVoice } from '@/lib/player';
import { useItem } from '@/lib/store';

/** Two big choices. Tapping one saves it and lets it speak. */
export default function VoicePick({ quiet = false }: { quiet?: boolean }) {
  const [saved, save] = useItem<string>('set:voice', 'anna'), now = toVoice(saved), p = usePlayer();
  return (
    <div className="voices" role="group" aria-label="Choose a voice">
      {VOICES.map((v) => {
        const track = { id: `voice-${v.id}`, title: `${v.name} says hello`, href: '/account', clips: ['prayer-aaronic-blessing'] }, on = p.track?.id === track.id;
        return (
          <button key={v.id} type="button" aria-pressed={now === v.id} onClick={() => { save(v.id); if (on) return stop(); if (p.track && !p.track.id.startsWith('voice-')) return; stop(); applyVoice(v.id); if (!quiet) play(track); }}>
            <svg viewBox="0 0 100 60" aria-hidden="true">{(v.id === 'anna' ? [12, 26, 40, 54, 44, 30, 46, 34, 20, 10] : [22, 34, 44, 50, 52, 50, 46, 38, 28, 18]).map((h, i) => <rect key={i} x={6 + i * 9.2} y={30 - h / 2} width="5" height={h} rx="2.500" className={on ? 'go' : ''} style={{ animationDelay: `${i * -0.13}s` }} />)}</svg>
            <b>{v.name}</b><small>{v.line}</small><em>{on ? 'Tap to stop' : now === v.id ? 'Your voice' : 'Choose and hear'}</em>
          </button>
        );
      })}
    </div>
  );
}
