import { iso, type Day } from './church-year';

/**
 * A streak with grace: one missed day in any seven is forgiven, because a single missed day does not undo a habit
 * (Lally and others, European Journal of Social Psychology, 2010). Today only counts once it is done.
 */
export function graceStreak(has: (day: string) => boolean, t: Day): { n: number; grace: Day[] } {
  let n = 0, d = has(iso(t)) ? t : t - 1, miss = Infinity;
  const grace: Day[] = [];
  for (;;) {
    if (has(iso(d))) { n++; d--; continue; }
    if ((miss === Infinity || miss - d >= 7) && has(iso(d - 1))) { miss = d; grace.push(d); d--; continue; }
    return { n, grace: n ? grace : [] };
  }
}
/** The average time for a new daily action to feel automatic in that study. The range was wide: 18 to 254 days. */
export const PATH = 66;
export const MEDALS: { at: number; name: string; symbol: 'spark' | 'grain' | 'flame' | 'anchor' | 'tree' | 'mountain' | 'sunrise' | 'crown' | 'star' }[] = [
  { at: 1, name: 'First light', symbol: 'spark' }, { at: 3, name: 'Seed', symbol: 'grain' }, { at: 7, name: 'One week', symbol: 'flame' }, { at: 21, name: 'Anchored', symbol: 'anchor' },
  { at: 40, name: 'Forty days', symbol: 'mountain' }, { at: 66, name: 'Rooted', symbol: 'tree' }, { at: 100, name: 'One hundred', symbol: 'sunrise' }, { at: 200, name: 'Faithful', symbol: 'star' }, { at: 365, name: 'A whole year', symbol: 'crown' },
];
