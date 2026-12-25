import { BOOKS } from '@/lib/books';
import type { SymbolId } from '@/components/Symbol';

export type Plan = { id: string; name: string; symbol: SymbolId; short: string; days: string[][] };

/** Chapter list for a run of books: "Genesis 1", "Genesis 2"… */
const chapters = (from: number, to: number) =>
  BOOKS.filter((b) => b.id >= from && b.id <= to).flatMap((b) => Array.from({ length: b.chapters }, (_, i) => `${b.name} ${i + 1}`));
/** Splits a list into n days, as evenly as possible. */
function spread(list: string[], n: number): string[][] {
  return Array.from({ length: n }, (_, i) => list.slice(Math.round((i * list.length) / n), Math.round(((i + 1) * list.length) / n)));
}
const each = (s: string) => s.split('|').map((d) => d.split(';').map((x) => x.trim()));

const ot = chapters(1, 39).filter((c) => !c.startsWith('Psalms')), nt = chapters(40, 66), ps = chapters(19, 19);
const year = (() => {
  const a = spread(ot, 365), b = spread(nt, 365), c = spread(ps, 365);
  return a.map((x, i) => [...x, ...b[i], ...c[i]]);
})();

export const PLANS: Plan[] = [
  { id: 'start-here', name: 'Start here', symbol: 'path', short: 'New to the Bible? Seven short readings that show what it is about.', days: each('Genesis 1:1-31|Psalm 23|Isaiah 53:1-12|John 1:1-18|Luke 15:11-32|John 20:1-31|Romans 8:18-39') },
  { id: 'advent', name: 'Advent with Luke', symbol: 'wreath', short: 'One chapter a day for the 24 days of December before Christmas.', days: chapters(42, 42).map((c) => [c]) },
  { id: 'gospels-30', name: 'The four Gospels', symbol: 'fish', short: 'The life of Jesus in thirty days, about three chapters a day.', days: spread(chapters(40, 43), 30) },
  { id: 'psalms-30', name: 'Psalms in a month', symbol: 'music', short: 'Five psalms a day, a rhythm Christians have kept for centuries.', days: spread(ps, 30) },
  { id: 'proverbs-31', name: 'Proverbs, one a day', symbol: 'brain', short: 'Thirty-one chapters. Read the one that matches today’s date.', days: chapters(20, 20).map((c) => [c]) },
  { id: 'lent-40', name: 'Forty days of Lent', symbol: 'thorns', short: 'Mark, John and the songs of the suffering servant, ending at the empty tomb.', days: [...chapters(41, 41).map((c) => [c]), ['Isaiah 42'], ['Isaiah 53'], ['Psalms 22'], ...chapters(43, 43).map((c) => [c])] },
  { id: 'hard-times', name: 'When life is hard', symbol: 'anchor', short: 'Fourteen readings for grief, worry and long nights.', days: each('Psalm 34|Psalm 42|1 Kings 19:1-18|Psalm 46|Isaiah 40:25-31|Lamentations 3:19-33|Matthew 11:25-30|John 11:17-44|Psalm 77|2 Corinthians 4:7-18|Romans 8:18-39|Psalm 121|John 14:1-27|Revelation 21:1-7') },
  { id: 'nt-90', name: 'The New Testament', symbol: 'flame', short: 'Matthew to Revelation in ninety days.', days: spread(nt, 90) },
  { id: 'bible-year', name: 'The Bible in a year', symbol: 'book', short: 'Old Testament, New Testament and Psalms together, every day for a year.', days: year },
];
export const PLAN_BY_ID = new Map(PLANS.map((p) => [p.id, p]));
/** Saved as `plan:<id>`: which day numbers (from 0) are finished, and when it was started. */
export type PlanState = { start: string; done: number[] };
