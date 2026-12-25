'use client';

import { useRef, useState } from 'react';
import { iso, today } from '@/lib/church-year';
import { setItem, useItems, useNow } from '@/lib/store';
import { QUESTION_COUNT, questions, QUIZ_CATS, type Question } from '@/content/quiz';
import Ref from './Ref';
import Symbol from './Symbol';

type Score = { right: number; of: number };
type Game = { title: string; qs: Question[]; daily: boolean };

export function streakOf(has: (day: string) => boolean, t: number): number {
  let n = 0, d = has(iso(t)) ? t : t - 1; // today still counts as open
  while (has(iso(d))) { n++; d--; }
  return n;
}

export default function Quiz() {
  const now = useNow(60_000);
  const [scores] = useItems<Score>('quiz:');
  const [game, setGame] = useState<Game | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [right, setRight] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const t = now ? today(now) : null;
  const key = t === null ? '' : iso(t);
  const did = scores[key];
  const streak = t === null ? 0 : streakOf((d) => !!scores[d], t);

  const start = (g: Game) => { setGame(g); setI(0); setPicked(null); setRight(0); top.current?.scrollIntoView({ block: 'start' }); };
  const daily = () => t !== null && start({ title: 'Today’s five', qs: questions(null, t, 5), daily: true });
  const next = () => {
    if (i + 1 === game!.qs.length && game!.daily && !did) setItem(`quiz:${key}`, { right, of: game!.qs.length });
    setI(i + 1);
    setPicked(null);
  };

  if (game && i < game.qs.length) {
    const q = game.qs[i];
    return (
      <div className="quiz" ref={top}>
        <div className="quiz-bar"><b>{game.title}</b><span>{i + 1} of {game.qs.length}</span><button type="button" className="back-link" onClick={() => setGame(null)}>Leave</button></div>
        <div className="track" aria-hidden="true"><i style={{ width: `${((i + (picked === null ? 0 : 1)) / game.qs.length) * 100}%` }} /></div>
        <h2>{q.q}</h2>
        <div className="opts">
          {q.options.map((o, k) => (
            <button key={o} type="button" disabled={picked !== null} className={picked === null ? '' : k === q.answer ? 'yes' : k === picked ? 'no' : 'dim'} onClick={() => { setPicked(k); if (k === q.answer) setRight(right + 1); }}>
              <i aria-hidden="true">{picked !== null && k === q.answer ? '✓' : picked === k ? '✕' : 'ABCD'[k]}</i>{o}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {picked !== null && (
            <div className="why"><p><b>{picked === q.answer ? 'That’s right.' : `Not quite. The answer: ${q.options[q.answer].replace(/[.”]*$/, '')}${q.options[q.answer].includes('“') ? '”' : ''}.`}</b> {q.why} <Ref r={q.ref} /></p><button type="button" className="btn btn-primary" onClick={next}>{i + 1 === game.qs.length ? 'See your score' : 'Next question'}</button></div>
          )}
        </div>
      </div>
    );
  }
  if (game) {
    const all = right === game.qs.length;
    return (
      <div className="quiz done" ref={top}>
        <Symbol s={all ? 'crown' : 'spark'} size={120} />
        <h2>{right} out of {game.qs.length}</h2>
        <p>{all ? 'Every one right. Well done.' : right >= game.qs.length / 2 ? 'Good work. The links in each answer will take you to the full story.' : 'Every question is a chapter waiting to be read. Try again, and follow the links as you go.'}</p>
        {game.daily && <p>{streak > 1 ? `You have played ${streak} days in a row.` : 'Come back tomorrow for five new questions.'}</p>}
        <div className="row"><button type="button" className="btn btn-primary" onClick={() => start({ ...game, daily: false, title: game.daily ? 'Practice' : game.title, qs: questions(game.daily ? null : game.qs[0].cat, Date.now() % 1e6, 10) })}>Play another round</button><button type="button" className="btn btn-ghost" onClick={() => setGame(null)}>All quizzes</button></div>
      </div>
    );
  }
  return (
    <div ref={top}>
      <section className="daily">
        <Symbol s="question" size={150} />
        <div>
          <h2>Today’s five</h2>
          <p>{did ? `You scored ${did.right} out of ${did.of} today.` : 'The same five questions for everyone, new every day.'}{streak > 0 && ` Your streak: ${streak} ${streak === 1 ? 'day' : 'days'}.`}</p>
          <button type="button" className="btn btn-sun" onClick={daily} disabled={t === null}>{did ? 'Play again' : 'Start'}</button>
        </div>
      </section>
      <h2 className="sub">Choose a subject</h2>
      <div className="cats">
        {QUIZ_CATS.map((c) => <button key={c.id} type="button" onClick={() => start({ title: c.name, qs: questions(c.id, Date.now() % 1e6, 10), daily: false })}><Symbol s={c.symbol} size={64} />{c.name}</button>)}
      </div>
      <p className="hint">{QUESTION_COUNT} questions, each with the verse behind the answer.</p>
    </div>
  );
}
