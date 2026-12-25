import { useEffect, useMemo, useState } from 'react';
import Link, { go } from '@/web/nav';
import Shell from '@/components/Shell';
import AccountButton from '@/components/AccountButton';
import Basilica from '@/components/Basilica';
import { useHabit, dailyTrack } from '@/components/DailyFive';
import { SearchIcon } from '@/components/icons';
import Mark from '@/components/Mark';
import { Play } from '@/components/Player';
import Ref from '@/components/Ref';
import Scene from '@/components/Scene';
import SignInForm from '@/components/SignInForm';
import Symbol from '@/components/Symbol';
import VoicePick from '@/components/VoicePick';
import { DAILIES, dailyFor } from '@/content/daily';
import { daysBetween } from '@/content/days';
import { JOURNEYS } from '@/content/journeys';
import { SLEEPS } from '@/content/sleep';
import { STORIES, STORY_BY_SLUG } from '@/content/stories';
import { toVoice, VOICES } from '@/content/voices';
import { PRAYERS } from '@/content/prayers';
import { useSession } from '@/lib/auth-client';
import { fmt, seasonOf, ymd } from '@/lib/church-year';
import { dailyVerses } from '@/lib/daily';
import { canHear, useMember } from '@/lib/member';
import { MENU } from '@/lib/menu';
import { offline, phone } from '@/lib/platform';
import { minutes, seconds } from '@/lib/player';
import { clock, mins, useHours } from '@/lib/reminders';
import { setItem, useItem, useNow } from '@/lib/store';
import CLIPS from '@/content/clips.json';

/** The first screen: what today asks of you, and nothing else above it. */
export function AppHome() {
  const now = useNow(), { t, done, streak, total } = useHabit(), { data } = useSession(), hours = useHours();
  const [verse, setVerse] = useState<{ ref: string; bsb: string } | null>(null), [last, setLast] = useState<{ href: string; label: string } | null>(null);
  useEffect(() => { if (t !== null) dailyVerses().then((v) => setVerse(v[t % v.length]), () => {}); }, [t]);
  useEffect(() => { try { const v = JSON.parse(localStorage.getItem('selah:last') || 'null'); if (v?.href?.startsWith('/read/')) setLast(v); } catch {} }, []);
  if (t === null || !now) return <Shell><div style={{ minHeight: 700 }} aria-busy="true" /></Shell>;
  const h = now.getHours(), m = h * 60 + now.getMinutes(), part = h < 5 || h >= 21 ? 'night' : h >= 17 ? 'evening' : 'day';
  const i = dailyFor(ymd(t).d), d = DAILIES[i], hour = [...hours].reverse().find((x) => m >= mins(x.at)) ?? hours.at(-1)!;
  const feast = daysBetween(t, t + 45).find((x) => x.day.major) ?? daysBetween(t, t + 45)[0], name = data?.user?.name?.split(' ')[0];
  const hi = part === 'night' ? 'Rest well' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  return (
    <Shell>
      <section className={`ahero ${part}`}>
        <div className="ahero-top"><Link href="/" className="brand"><Mark size={32} />Selah</Link><span><button type="button" className="hbtn" aria-label="Search" onClick={() => window.dispatchEvent(new Event('selah:search'))}><SearchIcon /></button><AccountButton compact /></span></div>
        <h1>{hi}{name ? `, ${name}` : ''}.</h1>
        <Link href="/calendar" className="aday">{fmt(t)}<span><i />{seasonOf(t).line}</span></Link>
        <Link href="/today" className={`asun${done ? ' done' : ''}`}>
          <span className="asun-disc"><b>{done ? 'Amen' : 'Begin'}</b><small>{done ? 'See your path' : d.t}</small></span>
        </Link>
        <Basilica />
      </section>
      <div className="ahome">
        <section className="astreak"><p><b>{streak}</b>in a row</p><p><b>{total}</b>{total === 1 ? 'day' : 'days'}</p><Play track={dailyTrack(i)} label="Hear today’s" className="btn btn-primary small" /></section>
        {verse && <figure className="averse"><blockquote>{verse.bsb}</blockquote><figcaption><Ref r={verse.ref} t="bsb" /></figcaption></figure>}
        <Link href={`/prayer/${hour.id}`} className="anow"><Symbol s={hour.symbol} size={84} /><span><b>{hour.name}</b>{hour.line}</span></Link>
        <section><h2>Carry on</h2><div className="arow2"><Link href={last?.href ?? '/read/john/1'}><Symbol s="book" size={56} /><b>{last?.label ?? 'John 1'}</b><small>{last ? 'Keep reading' : 'A good place to start'}</small></Link><Link href="/journal"><Symbol s="pen" size={56} /><b>Prayer list</b><small>Who is on your heart?</small></Link><Link href="/quiz"><Symbol s="question" size={56} /><b>Bible quiz</b><small>Five new questions</small></Link><Link href="/ask"><Symbol s="spark" size={56} /><b>Selah AI</b><small>Ask anything</small></Link></div></section>
        <section><div className="ahead"><h2>Guided journeys</h2><Link href="/journeys">All</Link></div><div className="arail">{JOURNEYS.map((j) => <Link key={j.id} href={`/journeys/${j.id}`}><Symbol s={j.symbol} size={120} /><b>{j.name}</b><small>{j.days} days</small></Link>)}</div></section>
        {feast && <Link href={`/days/${feast.day.slug}`} className="afeast"><Symbol s={feast.day.symbol} size={92} /><span><small>{feast.n === t ? 'Today' : feast.n === t + 1 ? 'Tomorrow' : `In ${feast.n - t} days`}</small><b>{feast.day.name}</b>{feast.day.short}</span></Link>}
        <section><div className="ahead"><h2>Stories</h2><Link href="/stories">All 25</Link></div><div className="arail wide">{['nativity', 'calming-storm', 'prodigal-son', 'creation'].map((s) => STORY_BY_SLUG.get(s)!).map((s) => <Link key={s.slug} href={`/stories/${s.slug}`}><Scene story={s} /><b>{s.title}</b></Link>)}</div></section>
        <Link href="/sleep" className="anight"><Symbol s="moon" size={92} /><span><b>Can’t sleep?</b>Slow stories and night psalms, over soft rain.</span></Link>
      </div>
    </Shell>
  );
}

export function Explore() {
  return (
    <Shell>
      <div className="aexp">
        <h1>Explore</h1>
        <button type="button" className="asearch" onClick={() => window.dispatchEvent(new Event('selah:search'))}><SearchIcon />Search the Bible and Selah</button>
        <Link href="/ask" className="aask"><Symbol s="spark" size={88} /><span><b>Ask Selah AI</b>What does the Bible say about starting over?</span></Link>
        {MENU.filter((g) => g.name !== 'You').map((g) => <section key={g.name}><h2>{g.name}</h2><ul>{g.items.filter((x) => x.href !== '/ask').map((x) => <li key={x.href}><Link href={x.href}><Symbol s={x.symbol} size={58} /><span><b>{x.name}</b>{x.line}</span></Link></li>)}</ul></section>)}
      </div>
    </Shell>
  );
}

/** Four short steps the first time the app opens. Each can be changed later. */
export function Welcome() {
  const [n, setN] = useState(0), { data } = useSession(), [at, setAt] = useState('07:15'), [voice] = useItem<string>('set:voice', 'anna'), [asked, setAsked] = useState(false);
  const finish = () => { try { localStorage.setItem('selah:welcomed', '1'); } catch {} go('/', true); };
  const steps = [
    <div key="0" className="wel-hello"><svg viewBox="58 54 444 456" aria-hidden="true"><circle cx="280" cy="280" r="220" fill="#FFFFFF" /><path d="M253 55H307L294 248H266ZM266 248H294L311 506H249ZM130 194 280 212 430 194V246L280 228 130 246Z" fill="#7B1424" /></svg><h1>Five quiet minutes with God, every day.</h1><p>The Bible, prayer and rest, in one calm place.</p></div>,
    <div key="1"><h1>Who should pray with you?</h1><p>Tap a voice to hear it. You can change it at any time.</p><VoicePick /></div>,
    <div key="2"><h1>When will you stop and pray?</h1><p>Habits last when they have a time. We’ll nudge you gently.</p><div className="wel-times">{[['07:15', 'With my coffee', 'sunrise'], ['12:30', 'At lunch', 'noon'], ['21:30', 'Before bed', 'moon']].map(([x, l, s]) => <button key={x} type="button" aria-pressed={at === x} onClick={() => setAt(x)}><Symbol s={s as 'moon'} size={54} /><span><b>{l}</b>{clock(x)}</span></button>)}</div><label className="field">Or choose a time<input type="time" id="wel-at" value={at} onChange={(e) => e.target.value && setAt(e.target.value)} /></label></div>,
    <div key="3"><h1>{data?.user ? 'You’re signed in.' : 'Keep your place.'}</h1><p>{data?.user ? `As ${data.user.email}.` : 'Sign in so your streak and prayers are safe if you change phones.'}</p>{!data?.user && <SignInForm next={() => '/'} onDone={finish} />}</div>,
  ];
  const next = () => {
    if (n === 2) { setItem('rem:daily', { on: true, at }); if (phone && !asked) { phone.ask(); setAsked(true); } }
    if (n === 3) return finish();
    setN(n + 1);
  };
  return (
    <main className={`welcome s${n}`} id="main">
      <div className="wel-dots" aria-label={`Step ${n + 1} of 4`}>{steps.map((_, k) => <i key={k} className={k <= n ? 'on' : ''} />)}</div>
      <div className="wel-body">{steps[n]}</div>
      <div className="wel-foot"><button type="button" className="btn btn-primary" onClick={next}>{['Begin', `Pray with ${VOICES.find((v) => v.id === toVoice(voice))!.name}`, `Remind me at ${clock(at)}`, data?.user ? 'Open Selah' : 'Not now'][n]}</button>{n > 0 && n < 3 && <button type="button" className="back-link" onClick={() => (n === 2 ? setN(3) : setN(n + 1))}>Skip</button>}</div>
    </main>
  );
}

const GROUPS: { id: string; name: string; line: string; symbol: 'flame' | 'hands' | 'sunrise' | 'steps' | 'moon' | 'ark'; test: (id: string) => boolean }[] = [
  { id: 'daily', name: 'The Daily Five', line: '30 sessions', symbol: 'flame', test: (x) => x.startsWith('daily-') },
  { id: 'prayer', name: 'Prayers', line: `${PRAYERS.length} prayers`, symbol: 'hands', test: (x) => x.startsWith('prayer-') },
  { id: 'hour', name: 'Prayer services', line: 'With every reading', symbol: 'sunrise', test: (x) => x.startsWith('hour-') || x.startsWith('bible-') },
  { id: 'journey', name: 'Journeys', line: `${JOURNEYS.length} journeys`, symbol: 'steps', test: (x) => JOURNEYS.some((j) => x.startsWith(j.id + '-')) },
  { id: 'sleep', name: 'Sleep', line: `${SLEEPS.filter((s) => !s.psalm).length} stories`, symbol: 'moon', test: (x) => x.startsWith('sleep-') },
  { id: 'story', name: 'Bible stories', line: `${STORIES.length} stories`, symbol: 'ark', test: (x) => x.startsWith('story-') },
];
export function Offline() {
  const me = useMember(), [v] = useItem<string>('set:voice', 'anna'), voice = toVoice(v);
  const [have, setHave] = useState<Set<string>>(new Set()), [busy, setBusy] = useState(''), [pct, setPct] = useState(0), [msg, setMsg] = useState('');
  const load = () => offline?.saved(voice).then(setHave, () => {});
  useEffect(() => { load(); }, [voice]); // eslint-disable-line react-hooks/exhaustive-deps
  const all = useMemo(() => Object.keys((CLIPS as unknown as Record<string, object>)[voice]), [voice]);
  return (
    <Shell>
      <div className="wrap body aoff">
        <h1>Saved for offline</h1>
        <p>The whole Bible in all three translations is already on your phone. Save recordings here to hear them anywhere.</p>
        <ul>
          <li><Symbol s="book" size={64} /><span><b>The Bible</b>KJV, BSB and WEB</span><em>Always here</em></li>
          {GROUPS.map((g) => {
            const ids = all.filter((x) => g.test(x) && (me.member || canHear(x))), left = ids.filter((x) => !have.has(x)), s = seconds(left, voice);
            return <li key={g.id}><Symbol s={g.symbol} size={64} /><span><b>{g.name}</b>{me.member ? g.line : `${ids.length} free ${ids.length === 1 ? 'recording' : 'recordings'}`}{left.length > 0 && `, ${minutes(s)}, ${Math.max(1, Math.round((s * 6) / 1000))} MB`}</span>
              {!left.length ? <em>Saved</em> : busy === g.id ? <em>{pct}%</em> : <button type="button" className="btn btn-primary small" disabled={!!busy} onClick={async () => { setBusy(g.id); setPct(0); setMsg(''); try { await offline!.save(left, voice, (n) => setPct(Math.round((n / left.length) * 100))); } catch { setMsg('Some recordings didn’t save. Check your connection and try again.'); } setBusy(''); load(); }}>Save</button>}</li>;
          })}
        </ul>
        <p className="hint">Saved in {VOICES.find((x) => x.id === voice)!.name}’s voice. {!me.member && <Link href="/benefits">Members can save everything.</Link>}</p>
        {msg && <p className="care" role="status">{msg}</p>}
        {have.size > 0 && <button type="button" className="back-link" onClick={() => offline?.clear().then(load)}>Remove everything I saved</button>}
      </div>
    </Shell>
  );
}
