import { Component, Fragment, StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import About from '@/app/about/page';
import Ask from '@/app/ask/page';
import Basics from '@/app/basics/page';
import Calendar from '@/app/calendar/page';
import Days from '@/app/days/page';
import DayPage from '@/app/days/[slug]/page';
import Journal from '@/app/journal/page';
import ListenPage from '@/app/listen/page';
import MemorizePage from '@/app/memorize/page';
import Names from '@/app/names/page';
import Missing from '@/app/not-found';
import Occasions from '@/app/occasions/page';
import OccasionPage from '@/app/occasions/[slug]/page';
import Home from '@/app/page';
import PlansPage from '@/app/plans/page';
import PlanPage from '@/app/plans/[id]/page';
import Practices from '@/app/practices/page';
import PracticePage from '@/app/practices/[slug]/page';
import Prayer from '@/app/prayer/page';
import HourPage from '@/app/prayer/[hour]/page';
import Prayers from '@/app/prayers/page';
import PrayerPage from '@/app/prayers/[slug]/page';
import QuizPage from '@/app/quiz/page';
import Read from '@/app/read/page';
import Chapter from '@/app/read/[book]/[chapter]/page';
import RemindersPage from '@/app/reminders/page';
import StoriesPage from '@/app/stories/page';
import StoryPage from '@/app/stories/[slug]/page';
import JourneysPage from '@/app/journeys/page';
import JourneyPage from '@/app/journeys/[id]/page';
import JourneyDayPage from '@/app/journeys/[id]/[day]/page';
import MembershipPage from '@/app/membership/page';
import PrintPage from '@/app/printables/page';
import SleepPage from '@/app/sleep/page';
import TermsPage from '@/app/terms/page';
import TodayPage from '@/app/today/page';
import AccountPage from '@/app/account/page';
import AppInfo from '@/app/app/page';
import BenefitsPage from '@/app/benefits/page';
import DonatePage from '@/app/donate/page';
import LoginPage from '@/app/login/page';
import SignInSheet from '@/components/SignInSheet';
import Toast from './Toast';
import Bridge from './Bridge';
import { AppHome, Explore, Offline, Welcome } from './app/Pages';
import JoinSheet from '@/components/JoinSheet';
import Player from '@/components/Player';
import WalkPage from '@/app/walk/page';
import ReminderEngine from '@/components/ReminderEngine';
import SeasonTint from '@/components/SeasonTint';
import { go, NotFound, Redirect, setKnown, useHere } from './nav';
import Privacy from './Privacy';
import Sync from './Sync';
import './fonts.css';
import '../app/globals.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
declare const APP: boolean;
const ROUTES: [string, any][] = [
  ...(APP ? [['/', AppHome], ['/explore', Explore], ['/welcome', Welcome], ['/offline', Offline]] : [['/', Home]]) as [string, any][],
  ['/login', LoginPage], ['/account', AccountPage], ['/benefits', BenefitsPage], ['/donate', DonatePage], ['/app', AppInfo],
  ['/read', Read], ['/read/:book/:chapter', Chapter], ['/prayer', Prayer], ['/prayer/:hour', HourPage], ['/prayers', Prayers], ['/prayers/:slug', PrayerPage],
  ['/reminders', RemindersPage], ['/calendar', Calendar], ['/days', Days], ['/days/:slug', DayPage], ['/occasions', Occasions], ['/occasions/:slug', OccasionPage],
  ['/practices', Practices], ['/practices/:slug', PracticePage], ['/stories', StoriesPage], ['/stories/:slug', StoryPage], ['/plans', PlansPage], ['/plans/:id', PlanPage],
  ['/today', TodayPage], ['/journeys', JourneysPage], ['/journeys/:id', JourneyPage], ['/journeys/:id/:day', JourneyDayPage], ['/sleep', SleepPage], ['/membership', MembershipPage], ['/printables', PrintPage], ['/terms', TermsPage],
  ['/quiz', QuizPage], ['/walk', WalkPage], ['/journal', Journal], ['/memorize', MemorizePage], ['/names', Names], ['/basics', Basics], ['/listen', ListenPage], ['/ask', Ask], ['/about', About], ['/privacy', Privacy],
];
function match(path: string) {
  const a = path.split('/').filter(Boolean);
  for (const [pattern, page] of ROUTES) {
    const b = pattern.split('/').filter(Boolean);
    if (a.length !== b.length || !b.every((x, i) => x[0] === ':' || x === a[i])) continue;
    return { page, pattern, params: Object.fromEntries(b.flatMap((x, i) => (x[0] === ':' ? [[x.slice(1), a[i]]] : []))) };
  }
  return null;
}
setKnown((p) => !!match(p));

class Guard extends Component<{ children: React.ReactNode }, { err: unknown }> {
  state = { err: null as unknown };
  static getDerivedStateFromError = (err: unknown) => ({ err });
  componentDidCatch(e: unknown) { if (e instanceof Redirect) go(e.to, true); else if (!(e instanceof NotFound)) console.error(e); }
  render() { return this.state.err ? (this.state.err instanceof Redirect ? null : <Missing />) : this.props.children; }
}
const ASYNC = new Set<unknown>([Home, Chapter]);
/** Pages that load their text first. The page before stays up until the new one is ready. */
function Loading({ page, props, k }: { page: any; props: object; k: string }) {
  const [s, set] = useState<{ k: string; el: React.ReactNode } | null>(null);
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    let live = true;
    const timer = setTimeout(() => setSlow(true), 500);
    const done = (el: React.ReactNode) => { if (live) { clearTimeout(timer); setSlow(false); set({ k, el }); } };
    page(props).then(done, (e: unknown) => {
      if (e instanceof Redirect) return go(e.to, true);
      done(e instanceof NotFound ? <Missing /> : <div className="wrap body"><h1>We couldn’t load this page</h1><p>Check your connection, then try again.</p><button className="btn btn-primary" onClick={() => location.reload()}>Try again</button></div>);
    });
    return () => { live = false; clearTimeout(timer); };
  }, [k]); // eslint-disable-line react-hooks/exhaustive-deps
  return <>{slow && <div className="toast" role="status">Opening the Bible</div>}{s?.el ?? <div style={{ minHeight: '100vh' }} />}</>;
}
function App() {
  const at = useHere();
  const [path, q] = at.split('?');
  const m = match(path)!;
  const reading = m.page === Chapter;
  useEffect(() => { if (!reading) scrollTo({ top: 0 }); }, [path, reading]);
  useEffect(() => { const t = setTimeout(() => { const h = document.querySelector('main h1, #main h1, article h1')?.textContent; if (h) document.title = path === '/' ? 'Selah' : `${h} | Selah`; }, 60); return () => clearTimeout(t); }, [at, path]);
  const props = { params: m.params, searchParams: Object.fromEntries(new URLSearchParams(q ?? '')) };
  return (
    <Guard key={reading ? 'read' : path}>
      {ASYNC.has(m.page) ? <Loading page={m.page} props={props} k={at} /> : <Fragment key={path}><m.page {...props} /></Fragment>}
    </Guard>
  );
}
// The app opens with its welcome the first time.
if (APP) { let seen = true; try { seen = !!localStorage.getItem('selah:welcomed'); } catch {} if (!seen && !location.hash) go('/welcome', true); }
createRoot(document.getElementById('root')!).render(<StrictMode><App /><SeasonTint /><Player /><JoinSheet /><SignInSheet /><Toast /><Bridge /><ReminderEngine /><Sync /></StrictMode>);
