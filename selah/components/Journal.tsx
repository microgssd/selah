'use client';

import { useState } from 'react';
import { fmt, fromIso, iso, today } from '@/lib/church-year';
import { setItem, useItems } from '@/lib/store';
import Symbol from './Symbol';

type Ask = { text: string; who: string; on: string; answered?: string; how?: string };
const WHO = ['Family', 'Friends', 'Me', 'Church', 'The world'];

export default function Journal() {
  const [items, ready] = useItems<Ask>('pray:');
  const [text, setText] = useState('');
  const [who, setWho] = useState(WHO[0]);
  const [closing, setClosing] = useState<string | null>(null);
  const [how, setHow] = useState('');
  const list = Object.entries(items).sort((a, b) => (a[1].on < b[1].on ? 1 : a[1].on > b[1].on ? -1 : a[0] < b[0] ? 1 : -1));
  const open = list.filter(([, a]) => !a.answered), done = list.filter(([, a]) => a.answered);
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setItem(`pray:${Date.now().toString(36)}`, { text: text.trim().slice(0, 500), who, on: iso(today()) });
    setText('');
  };
  return (
    <div className="split">
      <section>
        <form className="ask-form" onSubmit={add}>
          <label className="field">What would you like to pray for?<textarea rows={3} value={text} maxLength={500} onChange={(e) => setText(e.target.value)} placeholder="Maya’s surgery on Thursday" /></label>
          <div className="seg wrapseg" role="group" aria-label="Who is it for?">{WHO.map((w) => <button key={w} type="button" aria-pressed={who === w} onClick={() => setWho(w)}>{w}</button>)}</div>
          <button className="btn btn-primary" type="submit" disabled={!text.trim()}>Add to my list</button>
        </form>
        <h2 className="sub">Praying for</h2>
        {ready && !open.length && <p>Your list is empty. Add a name or a need, and bring it to God each day.</p>}
        <ul className="asks">
          {open.map(([id, a]) => (
            <li key={id}>
              <p>{a.text}</p>
              <small>{a.who}. Since {fmt(fromIso(a.on), { month: 'long', day: 'numeric' })}.</small>
              {closing === id ? (
                <form onSubmit={(e) => { e.preventDefault(); setItem(`pray:${id}`, { ...a, answered: iso(today()), how: how.trim().slice(0, 500) }); setClosing(null); setHow(''); }}>
                  <label className="field">How was it answered? (optional)<input value={how} onChange={(e) => setHow(e.target.value)} autoFocus /></label>
                  <div className="row"><button className="btn btn-primary" type="submit">Save</button><button type="button" className="btn btn-ghost" onClick={() => setClosing(null)}>Cancel</button></div>
                </form>
              ) : (
                <div className="row"><button type="button" className="btn btn-ghost" onClick={() => { setClosing(id); setHow(''); }}>Answered</button><button type="button" className="back-link" onClick={() => window.confirm('Remove this prayer?') && setItem(`pray:${id}`, null)}>Remove</button></div>
              )}
            </li>
          ))}
        </ul>
      </section>
      <section className="answered">
        <Symbol s="sunrise" size={84} />
        <h2>Answered prayers</h2>
        {!done.length && <p>When a prayer is answered, mark it here. On hard days this list will remind you what God has done.</p>}
        <ul className="asks">
          {done.map(([id, a]) => <li key={id}><p>{a.text}</p>{a.how && <p>{a.how}</p>}<small>{fmt(fromIso(a.answered!), { month: 'long', day: 'numeric', year: 'numeric' })}</small><button type="button" className="back-link" onClick={() => setItem(`pray:${id}`, { ...a, answered: undefined, how: undefined })}>Move back</button></li>)}
        </ul>
        <p className="hint">Your prayers are saved on this device. When you are signed in, a private copy is kept so you can see them on your other devices.</p>
      </section>
    </div>
  );
}
