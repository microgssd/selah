import { useEffect, useRef, useState } from 'react';
type Voice = { speak(text: string, id: string): boolean; hush(): void };
const voice = () => (window as unknown as { SelahNative?: Voice }).SelahNative;

/** Reads aloud with the phone's own voice, one verse at a time. */
export default function Speak({ parts, label = 'Listen', onPart, className = 'btn btn-ghost' }: { parts: string[]; label?: string; onPart?: (i: number | null) => void; className?: string }) {
  const [on, setOn] = useState(false), run = useRef(''), cb = useRef(onPart);
  cb.current = onPart;
  const key = parts.join('|').slice(0, 80);
  const stop = () => { if (!run.current) return; run.current = ''; voice()?.hush(); setOn(false); cb.current?.(null); };
  useEffect(() => stop, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const say = (i: number) => { if (i >= parts.length) return stop(); cb.current?.(i); if (!voice()?.speak(parts[i], `${run.current}:${i}`)) stop(); };
  useEffect(() => {
    const f = (e: Event) => { const [id, i] = String((e as CustomEvent).detail).split(':'); if (id === run.current) say(Number(i) + 1); };
    addEventListener('selah:spoken', f);
    return () => removeEventListener('selah:spoken', f);
  });
  return <button type="button" className={className} aria-pressed={on} onClick={() => { if (on) return stop(); run.current = String(Date.now()); setOn(true); say(0); }}>{on ? 'Stop' : label}</button>;
}
