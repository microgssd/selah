'use client';

import { useState } from 'react';
import { DAILY } from '@/content/learn';
import { parseReference } from '@/lib/reference';
import { iso, today } from '@/lib/church-year';
import { setItem, useItems } from '@/lib/store';
import { TranslationPicker, usePassage } from './Passage';
import Speak from './Speak';

const PICKS = ['Psalm 23:1', 'John 3:16', 'Philippians 4:6-7', 'Proverbs 3:5-6', 'Joshua 1:9', 'Romans 8:28', 'Isaiah 41:10', 'Matthew 11:28', 'Psalm 46:10', 'Galatians 5:22-23', 'Micah 6:8', '1 John 1:9'];
const STEPS = ['Read it', 'Lose a few words', 'Lose half', 'First letters only', 'From memory'];
const slug = (r: string) => r.replace(/[^\w]+/g, '-');

function Words({ text, step, shown, show }: { text: string; step: number; shown: Set<number>; show: (i: number) => void }) {
  const words = text.split(' ');
  return (
    <p className="mem-text">
      {words.map((w, i) => {
        const k = (i * 7 + 3) % 10; // a fixed pattern, so each step hides more of the same words
        const hide = !shown.has(i) && (step === 1 ? k < 3 : step === 2 ? k < 6 : step >= 3);
        if (!hide) return <span key={i}>{w} </span>;
        const m = /^(\W*)(\w)([\w’'-]*)(.*)$/.exec(w);
        return <button key={i} type="button" onClick={() => show(i)} aria-label="Show this word" className={step === 3 ? 'first' : 'blank'} style={{ minWidth: `${w.length * 0.52}em` }}>{step === 3 && m ? `${m[1]}${m[2]}${m[4]}` : ' '}</button>;
      })}
    </p>
  );
}

export default function Memorize() {
  const [r, setR] = useState(PICKS[0]);
  const [own, setOwn] = useState('');
  const [bad, setBad] = useState(false);
  const [step, setStep] = useState(0);
  const [shown, setShown] = useState<Set<number>>(new Set());
  const [known] = useItems<{ ref: string; on: string }>('mem:');
  const p = usePassage(r);
  const go = (n: number) => { setStep(n); setShown(new Set()); };
  const pick = (x: string) => { setR(x); go(0); };
  const text = p && p !== 'error' ? p.verses.map((v) => v.text).join(' ') : '';
  const got = !!known[slug(r)];
  return (
    <div className="mem">
      <section className="mem-card">
        <div className="service-bar"><h2>{r.replace('-', '–')}</h2><TranslationPicker /></div>
        {p === 'error' ? <p>We couldn’t load that passage. Please try another.</p> : !text ? <p className="loading" aria-busy="true">Loading the verse</p> : <Words text={text} step={step} shown={shown} show={(i) => setShown(new Set(shown).add(i))} />}
        <ol className="steps5">{STEPS.map((s, i) => <li key={s}><button type="button" aria-current={i === step ? 'step' : undefined} onClick={() => go(i)}>{s}</button></li>)}</ol>
        <div className="row">
          {step < 4 ? <button type="button" className="btn btn-primary" onClick={() => go(step + 1)}>I’m ready for the next step</button> : <button type="button" className="btn btn-primary" onClick={() => setItem(`mem:${slug(r)}`, got ? null : { ref: r, on: iso(today()) })}>{got ? 'Remove from what I know' : 'I know it by heart'}</button>}
          {text && <Speak parts={[text]} />}
        </div>
        {step > 0 && <p className="hint">Tap a gap to see the word.</p>}
      </section>
      <section>
        <h2 className="sub">Choose a verse</h2>
        <div className="chips">{PICKS.map((x) => <button key={x} type="button" className="chip" aria-pressed={x === r} onClick={() => pick(x)}>{x.replace('-', '–')}</button>)}</div>
        <form className="row" onSubmit={(e) => { e.preventDefault(); const q = parseReference(own); const ok = !!q?.verse && (q.verseEnd ?? q.verse) - q.verse < 6; setBad(!ok); if (ok) { pick(own.trim()); setOwn(''); } }}>
          <label className="field">Or type your own<input value={own} onChange={(e) => setOwn(e.target.value)} placeholder="Romans 12:2" /></label>
          <button className="btn btn-ghost" type="submit">Use this verse</button>
        </form>
        {bad && <p className="signin-error" role="alert">Type a reference with a verse, such as Romans 12:2 or Psalm 1:1-3. Six verses at most.</p>}
        <button type="button" className="back-link" onClick={() => pick(DAILY[Math.floor(Math.random() * DAILY.length)])}>Surprise me</button>
        {Object.keys(known).length > 0 && <><h2 className="sub">Verses you know</h2><div className="chips">{Object.entries(known).map(([k, x]) => <button key={k} type="button" className="chip" onClick={() => pick(x.ref)}>{x.ref}</button>)}</div></>}
      </section>
    </div>
  );
}
