import { siteSearch } from '@/lib/site-search';
import { toTranslation } from '@/lib/translations';
import { getPassage } from './bible';

export async function loadPassage(ref: string, t: string) {
  const p = await getPassage(toTranslation(t), ref);
  if (!p) throw new Error('passage');
  return p;
}
export const loadSearch = (q: string, t: string, _s?: AbortSignal) => siteSearch(q, toTranslation(t));
