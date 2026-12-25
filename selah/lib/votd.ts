// Verse of the day: a rotating list of well-loved verses, picked by day of the year.
// [bookId, chapter, verse]
const VERSES: [number, number, number][] = [
  [19, 119, 105], [43, 3, 16], [19, 23, 1], [20, 3, 5], [23, 40, 31], [50, 4, 13], [45, 8, 28],
  [24, 29, 11], [40, 11, 28], [6, 1, 9], [19, 46, 1], [50, 4, 6], [43, 14, 6], [45, 12, 2],
  [58, 11, 1], [46, 13, 4], [19, 37, 4], [62, 4, 19], [40, 6, 33], [23, 41, 10], [47, 5, 17],
  [43, 16, 33], [19, 27, 1], [48, 2, 20], [25, 3, 22], [40, 5, 9], [19, 121, 1], [66, 21, 4],
  [49, 2, 8], [60, 5, 7], [19, 34, 18],
];

export function verseOfTheDay(date = new Date()) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const day = Math.floor((date.getTime() - start) / 86_400_000);
  const [b, c, v] = VERSES[day % VERSES.length];
  return { b, c, v };
}
