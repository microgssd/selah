import { useEffect, useRef, useState } from 'react';
import { use } from './claude';

/* eslint-disable @typescript-eslint/no-explicit-any */
let tts: any = null;
use('tts').then((t) => { tts = t; });

/** Reads aloud in a Claude voice where offered, otherwise in the device's own voice. */
export default function Speak({ parts, label = 'Listen', onPart, className = 'btn btn-ghost' }: { parts: string[]; label?: string; onPart?: (i: number | null) => void; className?: string }) {
  const [on, setOn] = useState(false);
  const [err, setErr] = useState('');
  const run = useRef(0);
  const cb = useRef(onPart);
  cb.current = onPart;
  const key = parts.join('|').slice(0, 80);

  const stop = () => {
    if (!run.current) return;
    run.current = 0;
    try { tts?.stop(); } catch {}
    try { speechSynthesis.cancel(); } catch {}
    setOn(false);
    cb.current?.(null);
  };
  useEffect(() => stop, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  const device = (id: number) => {
    if (typeof speechSynthesis === 'undefined') { setErr('Reading aloud isn’t available here.'); return stop(); }
    speechSynthesis.cancel();
    const voices = speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'));
    const voice = voices.find((v) => /natural|premium|enhanced|siri/i.test(v.name)) ?? voices.find((v) => v.lang === 'en-US') ?? voices[0];
    const say = (i: number) => {
      if (run.current !== id) return;
      if (i >= parts.length) return stop();
      cb.current?.(i);
      const u = new SpeechSynthesisUtterance(parts[i]);
      u.lang = 'en-US';
      if (voice) u.voice = voice;
      u.rate = 0.92;
      u.onend = () => say(i + 1);
      u.onerror = () => { if (run.current === id) { setErr('Reading aloud isn’t available here.'); stop(); } };
      speechSynthesis.speak(u);
    };
    say(0);
  };
  const play = async () => {
    const id = Date.now();
    run.current = id;
    setErr('');
    setOn(true);
    if (!tts) return device(id);
    let heard = false;
    const off = tts.onLine(({ id: line }: { id?: string }) => { if (run.current === id && line !== undefined) { heard = true; cb.current?.(Number(line)); } });
    try {
      await tts.speak(parts.map((text, i) => ({ text: text.slice(0, 2000), id: String(i) })), { language: 'en', rate: 0.95 });
      if (run.current === id) stop();
    } catch {
      if (run.current === id) { if (heard) stop(); else device(id); }
    } finally {
      if (typeof off === 'function') off();
    }
  };
  return <><button type="button" className={className} onClick={on ? stop : play} aria-pressed={on}>{on ? 'Stop' : label}</button>{err && <span className="hint" role="status">{err}</span>}</>;
}
