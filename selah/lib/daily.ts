import { DAILY } from '@/content/learn';
import { getVerse } from './bible';
import { parseReference, tidyQuote } from './reference';

/** The hundred verses of the day, in the two translations the home page uses. */
export async function dailyVerses() {
  return Promise.all(
    DAILY.map(async (ref) => {
      const r = parseReference(ref)!;
      const [kjv, bsb] = await Promise.all((['kjv', 'bsb'] as const).map((t) => getVerse(t, r.book.id, r.chapter, r.verse!)));
      return { ref, kjv: kjv!, bsb: tidyQuote(bsb ?? kjv!) };
    }),
  );
}
