'use client';

import Link from 'next/link';
import { Fragment, useEffect, useRef, useState } from 'react';
import { openSignIn, promptOneTap, useSession } from '@/lib/auth-client';
import { AI_NEEDS_ACCOUNT, AI_READY, askSelahAI, query } from '@/lib/platform';
import { SUGGESTIONS } from '@/content/ai';
import { takeCarried } from '@/lib/carry';
import { BOOKS } from '@/lib/books';
import { chapterHref, parseReference } from '@/lib/reference';
import { TRANSLATIONS } from '@/lib/translations';
import { useMember } from '@/lib/member';
import { setItem, useItems } from '@/lib/store';
import { CloseIcon } from './icons';
import Mark from './Mark';
import Symbol from './Symbol';

type Msg = { role: 'user' | 'assistant'; content: string; citations?: { ref: string; href: string }[] };

const READY = AI_READY;

// Matches "John 3:16", "1 Corinthians 13:4–7", "Psalm 23" so answers link straight into the reader.
const names = [...BOOKS.map((b) => b.name), 'Psalm'].sort((a, b) => b.length - a.length).map((n) => n.replace(/ /g, '\\s'));
const REF_RE = new RegExp(`\\b(${names.join('|')})\\s(\\d{1,3})(?::(\\d{1,3})(?:[–-](\\d{1,3}))?)?\\b`, 'g');

/** Links to pages of Selah, written by the model as [name](/address). Anything that leaves the site stays plain text. */
function linkify(text: string, t: string, keyBase: string): React.ReactNode[] {
  return text.split(/(\[[^\]]{1,80}\]\([^)\s]{1,120}\))/g).flatMap<React.ReactNode>((s, i) => {
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(s);
    if (!m) return refs(s, t, `${keyBase}.${i}`);
    return /^\/[a-z0-9/-]*$/.test(m[2]) ? [<Link key={`${keyBase}.${i}`} href={m[2]} className="ref-link">{m[1]}</Link>] : [m[1]];
  });
}
function refs(text: string, t: string, keyBase: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(REF_RE)) {
    const ref = parseReference(m[0].replace('–', '-'));
    if (!ref) continue;
    out.push(text.slice(last, m.index));
    out.push(
      <Link key={`${keyBase}-${m.index}`} href={chapterHref(ref.book.id, ref.chapter, t, ref.verse)} className="ref-link">
        {m[0]}
      </Link>,
    );
    last = m.index! + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}

/** Light formatting: paragraphs, "- " bullets, **bold**, and linked references. */
function Answer({ text, t }: { text: string; t: string }) {
  const blocks = text.split(/\n{2,}/);
  const inline = (s: string, k: string) =>
    s.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{linkify(part, t, `${k}b${i}`)}</b> : <Fragment key={i}>{linkify(part, t, `${k}t${i}`)}</Fragment>));
  return (
    <>
      {blocks.map((b, i) => {
        const lines = b.split('\n');
        if (lines.every((l) => /^\s*[-•]\s+/.test(l))) {
          return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\s*[-•]\s+/, ''), `${i}-${j}`)}</li>)}</ul>;
        }
        return <p key={i}>{lines.map((l, j) => <Fragment key={j}>{j > 0 && <br />}{inline(l.replace(/^#+\s*/, ''), `${i}-${j}`)}</Fragment>)}</p>;
      })}
    </>
  );
}

export default function AskChat() {
  const { data: session, isPending } = useSession();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [q, setQ] = useState('');
  const [t, setT] = useState('kjv');
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const [remaining, setRemaining] = useState<number | null>(null);
  const me = useMember();
  const [chats] = useItems<{ t: string; m: Msg[] }>('chat:');
  const chat = useRef('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isPending && !session?.user) promptOneTap();
  }, [isPending, session?.user]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading]);

  // A question passed from another page is filled in, ready to send.
  useEffect(() => {
    const x = takeCarried() || query('q');
    if (x) setQ(x.slice(0, 1000));
    if (location.search.includes('q=')) history.replaceState(history.state, '', location.pathname); // keep the question out of the address
  }, []);

  const ask = async (question: string) => {
    const text = question.trim();
    if (!text || loading) return;
    if (!READY) {
      setQ(text);
      setError('Selah AI isn’t switched on yet. Please check back soon.');
      return;
    }
    if (AI_NEEDS_ACCOUNT && !session?.user) {
      openSignIn('Sign in to ask Selah AI. It’s free.');
      return;
    }
    setError('');
    const next: Msg[] = [...messages, { role: 'user', content: text }];
    setMessages(next);
    setQ('');
    setLoading(true);
    setDraft('');
    try {
      const res = await askSelahAI(next.map(({ role, content }) => ({ role, content })), t, setDraft);
      const data = res.data;
      if (res.status === 401) {
        openSignIn('Sign in to ask Selah AI. It’s free.');
        setMessages(messages);
        setQ(text);
      } else if (res.status !== 200) {
        setError(data.error ?? 'Something went wrong.');
        setMessages(messages);
        setQ(text);
      } else {
        const all: Msg[] = [...next, { role: 'assistant', content: data.answer ?? '', citations: data.citations }];
        setMessages(all);
        if (me.member) { chat.current ||= String(Date.now()); setItem(`chat:${chat.current}`, { t: all[0].content.slice(0, 80), m: all.slice(-12) }); }
        if (typeof data.remaining === 'number') setRemaining(data.remaining);
      }
    } catch {
      setError('Couldn’t reach Selah AI. Check your connection and try again.');
      setMessages(messages);
      setQ(text);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ask" id="main">
      {messages.length === 0 && (
        <div className="ask-hero">
          <Symbol s="spark" size={110} />
          <h1>Ask Selah AI</h1>
          <p>Ask about the Bible, faith, prayer, holy days or anything in Selah. Answers point you to the chapter and verse, or to the right page.</p>
          <div className="ask-suggest">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => ask(s)}>{s}</button>
            ))}
          </div>
          {me.member && Object.keys(chats).length > 0 && (
            <div className="past-chats">
              <h2>Your chats</h2>
              <ul>{Object.entries(chats).sort(([a], [b]) => Number(b) - Number(a)).slice(0, 20).map(([id, c]) => <li key={id}><button type="button" onClick={() => { chat.current = id; setMessages(c.m); }}>{c.t}</button><button type="button" className="hbtn" aria-label={`Delete “${c.t}”`} onClick={() => setItem(`chat:${id}`, null)}><CloseIcon /></button></li>)}</ul>
            </div>
          )}
        </div>
      )}

      <div className="ask-thread" aria-live="polite">
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <p key={i} className="bubble-user">{m.content}</p>
          ) : (
            <article key={i} className="bubble-ai">
              <span className="ai-name"><Mark size={22} /> Selah AI</span>
              <Answer text={m.content} t={t} />
              {!!m.citations?.length && (
                <div className="cites">
                  <span>Read in context</span>
                  {m.citations.map((c) => (
                    <Link key={c.href} href={c.href}>{c.ref}</Link>
                  ))}
                </div>
              )}
            </article>
          ),
        )}
        {loading && (
          <article className={`bubble-ai${draft ? '' : ' thinking'}`} aria-busy="true">
            <span className="ai-name"><Mark size={22} /> Selah AI</span>
            {draft ? <Answer text={draft} t={t} /> : <p>Looking it up<span className="dots" aria-hidden="true">…</span></p>}
          </article>
        )}
        <div ref={endRef} />
      </div>

      <form
        className="ask-box"
        onSubmit={(e) => {
          e.preventDefault();
          ask(q);
        }}
      >
        {error && <p className="ask-error" role="alert">{error}</p>}
        <div className="ask-row">
          <label htmlFor="ask-q" className="sr-only">Your question</label>
          <textarea
            id="ask-q"
            rows={1}
            value={q}
            maxLength={1000}
            placeholder={messages.length ? 'Ask a follow-up…' : 'What does the Bible say about…'}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                ask(q);
              }
            }}
          />
          <button className="btn btn-primary" type="submit" disabled={loading || !q.trim()}>Ask</button>
        </div>
        <div className="ask-meta">
          <label htmlFor="ask-t">Quote from</label>
          <select id="ask-t" value={t} onChange={(e) => setT(e.target.value)}>
            {TRANSLATIONS.map((x) => <option key={x.id} value={x.id}>{x.short}</option>)}
          </select>
          {remaining !== null && <span>{remaining} questions left today</span>}
          <span className="ask-note">AI can make mistakes. Read the passages in context.</span>
        </div>
      </form>
    </div>
  );
}
