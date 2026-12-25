import type { MetadataRoute } from 'next';
import { DAYS } from '@/content/days';
import { PLANS } from '@/content/plans';
import { OCCASIONS, PRACTICES } from '@/content/practices';
import { HOURS, PRAYERS } from '@/content/prayers';
import { STORIES } from '@/content/stories';
import { BOOKS } from '@/lib/books';
import { MENU } from '@/lib/menu';
import { SITE } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/', '/about', '/privacy', ...MENU.flatMap((g) => g.items.map((x) => x.href)),
    ...DAYS.map((x) => `/days/${x.slug}`), ...PRACTICES.map((x) => `/practices/${x.slug}`), ...OCCASIONS.map((x) => `/occasions/${x.slug}`),
    ...PRAYERS.map((x) => `/prayers/${x.slug}`), ...HOURS.map((x) => `/prayer/${x.id}`), ...STORIES.map((x) => `/stories/${x.slug}`), ...PLANS.map((x) => `/plans/${x.id}`),
    ...BOOKS.flatMap((b) => Array.from({ length: b.chapters }, (_, i) => `/read/${b.slug}/${i + 1}`)),
  ];
  return paths.map((p) => ({ url: SITE + p }));
}
