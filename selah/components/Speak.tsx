'use client';

import { useEffect, useRef, useState } from 'react';

/** Reads text aloud with the device's own voice. No audio files, no cost. */
export default function Speak({ parts, label = 'Listen', onPart, className = 'btn btn-ghost' }: { parts: string[]; label?: string; onPart?: (i: number | null) => void; className?: string }) {
  const [on, setOn] = useState(false);
  const [can, setCan] = useState(false);
  const live = useRef(false);
  const cb = useRef(onPart);
  cb.current = onPart;
  const key = parts.join('|').slice(0, 80);

  const stop = () => {
    live.current = false;
    try { speechSynthesis.cancel(); } catch {}
    setOn(false);
    cb.current?.(null);
  };
  useEffect(() => { setCan(typeof speechSynthesis !== 'undefined'); }, []);
  useEffect(() => stop, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  const play = () => {
    speechSynthesis.cancel();
    live.current = true;
    setOn(true);
    const voices = speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'));
    const voice = voices.find((v) => /natural|premium|enhanced|siri/i.test(v.name)) ?? voices.find((v) => v.lang === 'en-US' && v.localService) ?? voices[0];
    const say = (i: number) => {
      if (!live.current) return;
      if (i >= parts.length) return stop();
      cb.current?.(i);
      const u = new SpeechSynthesisUtterance(parts[i]);
      u.lang = 'en-US';
      if (voice) u.voice = voice;
      u.rate = 0.92;
      u.onend = () => say(i + 1);
      u.onerror = () => { if (live.current) stop(); };
      speechSynthesis.speak(u);
    };
    say(0);
  };
  if (!can) return null;
  return <button type="button" className={className} onClick={on ? stop : play} aria-pressed={on}>{on ? 'Stop' : label}</button>;
}
