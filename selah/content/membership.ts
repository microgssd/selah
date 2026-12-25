/** Selah Plus: prices, what is free and what is not. Change a price here and in your payment provider. */
export type PlanId = 'monthly' | 'yearly' | 'family';
export type MemberPlan = { id: PlanId; name: string; price: number; per: 'month' | 'year'; line: string; points: string[]; best?: boolean };
export const TRIAL_DAYS = 7;
export const FAMILY_SEATS = 6;
export const AI_FREE = 5;
export const AI_PLUS = 50;
export const MEMBER_PLANS: MemberPlan[] = [
  { id: 'monthly', name: 'Monthly', price: 9.99, per: 'month', line: 'Good for one season, such as Lent.', points: ['Everything in Selah Plus', 'Cancel in two taps'] },
  { id: 'yearly', name: 'Yearly', price: 59.99, per: 'year', line: 'For people building a habit.', points: ['Everything in Selah Plus', 'Half the price of paying monthly'], best: true },
  { id: 'family', name: 'Family', price: 99.99, per: 'year', line: `For up to ${FAMILY_SEATS} people.`, points: ['Selah Plus for every person', 'Everyone keeps their own private prayers and notes'] },
];
export const money = (n: number) => `$${n.toFixed(2)}`;

export const COMPARE: { what: string; free: string; plus: string }[] = [
  { what: 'The whole Bible, search, highlights and notes', free: 'Yes', plus: 'Yes' },
  { what: 'The words of every prayer, service, story and guide', free: 'Yes', plus: 'Yes' },
  { what: 'The Daily Five, with audio', free: 'Yes', plus: 'Yes' },
  { what: 'Calendar, holy days, reminders, plans and quiz', free: 'Yes', plus: 'Yes' },
  { what: 'Recorded prayers', free: 'The 9 most needed', plus: 'All 28' },
  { what: 'Recorded prayer services', free: 'Morning, every day', plus: 'All four, every day' },
  { what: 'Guided journeys', free: 'The first days of each', plus: 'All 6, 77 days' },
  { what: 'Sleep stories and night psalms', free: '2', plus: 'All 12' },
  { what: 'Bible stories read aloud', free: '3', plus: 'All 25' },
  { what: 'Selah AI questions a day', free: String(AI_FREE), plus: `${AI_PLUS}, with saved chats` },
  { what: 'Printables', free: 'Table graces', plus: 'All 4' },
  { what: 'Your month with God', free: 'No', plus: 'Yes' },
];
/** The members' benefits page: what each part is, where it opens and how to use it. */
export const BENEFITS: { id: string; name: string; line: string; tip: string; href: string; open: string; symbol: 'hands' | 'sunrise' | 'steps' | 'moon' | 'ark' | 'spark' | 'letter' | 'calendar' }[] = [
  { id: 'prayer', name: 'Every prayer, recorded', line: 'All 28 prayers in both voices.', tip: 'Try one before you get out of bed.', href: '/prayers', open: 'Hear the prayers', symbol: 'hands' },
  { id: 'hour', name: 'Four prayer services a day', line: 'Morning, midday, evening and night, with new readings each day.', tip: 'Set a reminder for the one you will keep.', href: '/prayer', open: 'Pray now', symbol: 'sunrise' },
  { id: 'journey', name: 'Six guided journeys', line: '77 days with a teaching, a prayer and one thing to do.', tip: 'New here? Begin with First steps.', href: '/journeys', open: 'Choose a journey', symbol: 'steps' },
  { id: 'sleep', name: 'Sleep stories and night psalms', line: 'Twelve to fall asleep to, over rain, sea or soft chords.', tip: 'Set the timer, then put the phone face down.', href: '/sleep', open: 'Go to sleep', symbol: 'moon' },
  { id: 'story', name: 'Bible stories read aloud', line: 'All 25 illustrated stories, for bedtime or the car.', tip: 'Let the children choose the voice.', href: '/stories', open: 'Open the stories', symbol: 'ark' },
  { id: 'chat', name: 'More of Selah AI', line: `${AI_PLUS} questions a day, and your chats are saved.`, tip: 'Ask it to explain today’s reading.', href: '/ask', open: 'Ask a question', symbol: 'spark' },
  { id: 'print', name: 'Printables', line: 'A 30-day prayer journal, a Lent path, table graces and coloring pages.', tip: 'Print the graces for your kitchen table.', href: '/printables', open: 'Print something', symbol: 'letter' },
  { id: 'month', name: 'Your month with God', line: 'The days you prayed and everything you wrote, gathered for you.', tip: 'Read it on the last evening of the month.', href: '/today', open: 'See your month', symbol: 'calendar' },
];

const FREE_PRAYERS = ['lords-prayer', 'apostles-creed', 'nicene-creed', 'glory-be', 'jesus-prayer', 'hail-mary', 'when-anxious', 'when-you-cannot-pray', 'aaronic-blessing'];
const FREE_STORIES = ['nativity', 'creation', 'prodigal-son'];
const FREE_SLEEP = ['sleep-boat', 'psalm-23'];
const FREE_DAYS: Record<string, number> = { 'first-steps': 7, lent: 4, 'nine-days-of-peace': 2, grief: 2, gratitude: 2, marriage: 2 };
/** Passages heard in Morning Prayer, plus the psalm on the free sleep list. */
const FREE_BIBLE = new Set(['Psalm 51:15', 'Psalm 100', 'Psalm 63:1-8', 'Psalm 5:1-8', 'Psalm 24:1-6', 'Psalm 95:1-7', 'Psalm 51:1-12', 'Psalm 8', 'John 1:1-5', 'Lamentations 3:22-26', 'Romans 12:1-2', 'Colossians 3:12-15', 'Isaiah 40:28-31', 'Romans 5:6-8', 'Matthew 5:14-16', 'Psalm 23'].map((r) => refClip(r)));

export function refClip(ref: string) { return 'bible-' + ref.toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
export const dayFree = (journey: string, day: number) => day >= 1 && day <= (FREE_DAYS[journey] ?? 0);
export const sleepFree = (id: string) => FREE_SLEEP.includes(id);

/** The one rule for every recording and file. The server and the page both use it. */
export function isFree(id: string): boolean {
  if (id.startsWith('daily-') || id.startsWith('hour-morning') || id === 'print-graces') return true;
  if (id.startsWith('prayer-')) return FREE_PRAYERS.includes(id.slice(7));
  if (id.startsWith('story-')) return FREE_STORIES.includes(id.slice(6));
  if (id.startsWith('bible-')) return FREE_BIBLE.has(id);
  if (id.startsWith('sleep-')) return sleepFree(id);
  const m = /^(.+)-(\d+)$/.exec(id);
  return !!m && dayFree(m[1], Number(m[2]));
}
