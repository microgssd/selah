import { seasonOf, today } from './church-year';

/**
 * Listen page: music matched to what the reader is doing.
 *
 * Paste a public Spotify playlist link into `spotifyUrl` to show it as an embedded player
 * (ideally Selah's own playlists, so the brand shows on Spotify too). Until then each card
 * opens a Spotify search for that mood. No Spotify sign-in or developer app is needed.
 */
export type Mood = {
  id: string;
  title: string;
  when: string;
  description: string;
  search: string; // Spotify search used until a playlist link is added
  spotifyUrl?: string; // e.g. https://open.spotify.com/playlist/...
  verse: { ref: string; href: string };
  seasonal?: (d: Date) => boolean;
};

export const MOODS: Mood[] = [
  {
    id: 'reading',
    title: 'Quiet Reading',
    when: 'While you read',
    description: 'Soft instrumental piano and strings with no words, so your mind stays on the page.',
    search: 'instrumental worship piano',
    verse: { ref: 'Psalm 46:10', href: '/read/psalms/46?v=10' },
  },
  {
    id: 'morning',
    title: 'Morning Worship',
    when: 'Start of the day',
    description: 'Bright, hopeful modern worship to begin the day with praise.',
    search: 'morning worship',
    verse: { ref: 'Lamentations 3:22–23', href: '/read/lamentations/3?v=22' },
  },
  {
    id: 'hymns',
    title: 'Timeless Hymns',
    when: 'Sunday and anytime',
    description: 'Classic hymns like Amazing Grace and It Is Well with My Soul, old and newly recorded.',
    search: 'classic hymns',
    verse: { ref: 'Colossians 3:16', href: '/read/colossians/3?v=16' },
  },
  {
    id: 'prayer',
    title: 'Prayer & Soaking',
    when: 'Prayer time',
    description: 'Long, slow, spacious songs for praying, journaling and being still.',
    search: 'soaking worship prayer',
    verse: { ref: 'Philippians 4:6–7', href: '/read/philippians/4?v=6' },
  },
  {
    id: 'peace',
    title: 'Peace in Hard Times',
    when: 'Anxious or grieving',
    description: 'Gentle songs of comfort and trust for heavy days.',
    search: 'worship songs comfort hope',
    verse: { ref: 'Matthew 11:28', href: '/read/matthew/11?v=28' },
  },
  {
    id: 'sleep',
    title: 'Rest & Sleep',
    when: 'Evening',
    description: 'Calm instrumentals for winding down and falling asleep.',
    search: 'christian sleep instrumental',
    verse: { ref: 'Psalm 4:8', href: '/read/psalms/4?v=8' },
  },
  {
    id: 'gospel',
    title: 'Gospel Joy',
    when: 'Celebration',
    description: 'Choirs and gospel classics full of joy and thanksgiving.',
    search: 'gospel choir praise',
    verse: { ref: 'Psalm 100:1–2', href: '/read/psalms/100?v=1' },
  },
  {
    id: 'advent',
    title: 'Advent & Christmas',
    when: 'Advent and Christmas',
    description: 'Carols and Advent hymns, from O Come, O Come, Emmanuel to Silent Night.',
    search: 'christmas hymns carols',
    verse: { ref: 'Isaiah 9:6', href: '/read/isaiah/9?v=6' },
    seasonal: (d) => ['advent', 'christmas'].includes(seasonOf(today(d)).id),
  },
  {
    id: 'easter',
    title: 'Lent & Easter',
    when: 'Lent and Easter',
    description: 'Songs of the cross and resurrection for the journey to Easter.',
    search: 'easter worship songs',
    verse: { ref: '1 Corinthians 15:55', href: '/read/1-corinthians/15?v=55' },
    seasonal: (d) => ['lent', 'holy-week', 'easter'].includes(seasonOf(today(d)).id),
  },
];

/** Converts a normal Spotify link into its embed URL. */
export function spotifyEmbed(url: string) {
  const m = url.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(playlist|album|track)\/([A-Za-z0-9]+)/);
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0` : null;
}

export function spotifySearch(term: string) {
  return `https://open.spotify.com/search/${encodeURIComponent(term)}/playlists`;
}

/** Picks the best mood for right now: the church season first, then time of day. */
export function suggestedMood(d = new Date()): Mood {
  const seasonal = MOODS.find((m) => m.seasonal?.(d));
  if (seasonal) return seasonal;
  const h = d.getHours();
  if (h < 11) return MOODS.find((m) => m.id === 'morning')!;
  if (h >= 21 || h < 4) return MOODS.find((m) => m.id === 'sleep')!;
  return MOODS.find((m) => m.id === 'reading')!;
}
