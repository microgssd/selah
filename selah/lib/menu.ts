import type { SymbolId } from '@/components/Symbol';

export type Item = { href: string; name: string; line: string; symbol: SymbolId };
export const MENU: { name: string; items: Item[] }[] = [
  { name: 'Read', items: [
    { href: '/read', name: 'The Bible', line: 'KJV, BSB and WEB', symbol: 'book' },
    { href: '/stories', name: 'Bible stories', line: '25 illustrated stories', symbol: 'ark' },
    { href: '/plans', name: 'Reading plans', line: 'From one week to one year', symbol: 'path' },
    { href: '/memorize', name: 'Memorize', line: 'Learn a verse by heart', symbol: 'brain' },
    { href: '/names', name: 'Names of God', line: 'What each one means', symbol: 'crown' },
  ] },
  { name: 'Pray', items: [
    { href: '/prayer', name: 'Prayer times', line: 'Morning, midday, evening, night', symbol: 'sunrise' },
    { href: '/prayers', name: 'Prayers', line: 'Old and new, for every need', symbol: 'hands' },
    { href: '/journeys', name: 'Journeys', line: 'Guided days with audio', symbol: 'steps' },
    { href: '/sleep', name: 'Sleep', line: 'Slow stories and night psalms', symbol: 'moon' },
    { href: '/reminders', name: 'Reminders', line: 'A gentle nudge to pray', symbol: 'bell' },
    { href: '/journal', name: 'Prayer list', line: 'Ask, and mark the answers', symbol: 'pen' },
    { href: '/listen', name: 'Listen', line: 'Hymns and worship music', symbol: 'music' },
  ] },
  { name: 'Celebrate', items: [
    { href: '/calendar', name: 'Calendar', line: 'The Christian year', symbol: 'calendar' },
    { href: '/days', name: 'Holy days', line: 'What they mean, how to keep them', symbol: 'star' },
    { href: '/occasions', name: 'Life’s occasions', line: 'Weddings, births, grief and more', symbol: 'rings' },
    { href: '/practices', name: 'Practices', line: 'Rituals, step by step', symbol: 'cup' },
    { href: '/printables', name: 'Printables', line: 'Journal, coloring and more', symbol: 'letter' },
  ] },
  { name: 'Grow', items: [
    { href: '/today', name: 'The Daily Five', line: 'Five minutes, every day', symbol: 'flame' },
    { href: '/walk', name: 'My daily walk', line: 'Small habits and streaks', symbol: 'steps' },
    { href: '/quiz', name: 'Bible quiz', line: 'Five new questions a day', symbol: 'question' },
    { href: '/basics', name: 'The basics', line: 'Commandments, Beatitudes and more', symbol: 'tablets' },
    { href: '/ask', name: 'Selah AI', line: 'Ask anything, with verses', symbol: 'spark' },
    { href: '/membership', name: 'Selah Plus', line: 'Everything, with audio', symbol: 'key' },
  ] },
  { name: 'You', items: [
    { href: '/account', name: 'My progress', line: 'Streaks, chapters and milestones', symbol: 'tree' },
    { href: '/benefits', name: 'Member benefits', line: 'Everything in Selah Plus', symbol: 'crown' },
    { href: '/app', name: 'Get the app', line: 'Android now, iPhone soon', symbol: 'bell' },
    { href: '/donate', name: 'Support Selah', line: 'Give through PayPal', symbol: 'heart' },
  ] },
];
