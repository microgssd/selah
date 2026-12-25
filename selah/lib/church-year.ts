/**
 * The Christian year, worked out for any year. Dates are plain day numbers
 * (days since 1 Jan 1970), so time zones can never shift a feast by a day.
 */
export type Day = number;

export const dn = (y: number, m: number, d: number): Day => Math.round(Date.UTC(y, m - 1, d) / 864e5);
export const ymd = (n: Day) => {
  const d = new Date(n * 864e5);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), w: d.getUTCDay() };
};
export const iso = (n: Day) => new Date(n * 864e5).toISOString().slice(0, 10);
export const fromIso = (s: string): Day => Math.round(Date.parse(s + 'T00:00:00Z') / 864e5);
/** Today by the visitor's own clock. */
export const today = (d = new Date()): Day => dn(d.getFullYear(), d.getMonth() + 1, d.getDate());
export const fmt = (n: Day, o: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' }) =>
  new Date(n * 864e5).toLocaleDateString('en-US', { ...o, timeZone: 'UTC' });

/** Western Easter (Gregorian computus). */
export function easter(y: number): Day {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const x = h + l - 7 * m + 114;
  return dn(y, Math.floor(x / 31), (x % 31) + 1);
}
/** Orthodox Pascha (Julian computus, given as a modern date; valid 1900–2099). */
export function pascha(y: number): Day {
  const d = (19 * (y % 19) + 15) % 30, e = (2 * (y % 4) + 4 * (y % 7) - d + 34) % 7, x = d + e + 114;
  return dn(y, Math.floor(x / 31), (x % 31) + 1) + 13;
}
/** First Sunday of Advent: the fourth Sunday before Christmas Day. */
export function advent(y: number): Day {
  const c = dn(y, 12, 25);
  return c - (ymd(c).w || 7) - 21;
}
/** The nth weekday of a month (0 = Sunday). */
export function nth(y: number, m: number, w: number, n: number): Day {
  const f = dn(y, m, 1);
  return f + ((w - ymd(f).w + 7) % 7) + (n - 1) * 7;
}

export type Colour = 'violet' | 'white' | 'green' | 'red' | 'rose' | 'black';
export type Season = { id: string; name: string; colour: Colour; from: Day; to: Day; about: string };

export function seasonsFor(y: number): Season[] {
  const e = easter(y), a = advent(y);
  return [
    { id: 'christmas', name: 'Christmas', colour: 'white', from: dn(y - 1, 12, 25), to: dn(y, 1, 5), about: 'Twelve days to celebrate that God came to live among us in Jesus.' },
    { id: 'epiphany', name: 'Season after Epiphany', colour: 'green', from: dn(y, 1, 6), to: e - 47, about: 'Weeks to follow Jesus from his baptism through his early ministry.' },
    { id: 'lent', name: 'Lent', colour: 'violet', from: e - 46, to: e - 8, about: 'Forty days, not counting Sundays, of prayer, fasting and giving before Easter.' },
    { id: 'holy-week', name: 'Holy Week', colour: 'red', from: e - 7, to: e - 1, about: 'From the palms of Sunday to the silence of the tomb.' },
    { id: 'easter', name: 'Easter', colour: 'white', from: e, to: e + 49, about: 'Fifty days of joy in the resurrection, ending with Pentecost.' },
    { id: 'pentecost', name: 'Season after Pentecost', colour: 'green', from: e + 50, to: a - 1, about: 'The long green season for growing in everyday faith.' },
    { id: 'advent', name: 'Advent', colour: 'violet', from: a, to: dn(y, 12, 24), about: 'Four weeks of waiting: for Christmas, and for Christ to come again.' },
    { id: 'christmas', name: 'Christmas', colour: 'white', from: dn(y, 12, 25), to: dn(y + 1, 1, 5), about: 'Twelve days to celebrate that God came to live among us in Jesus.' },
  ];
}

const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'];
export function seasonOf(n: Day): Season & { line: string } {
  const s = seasonsFor(ymd(n).y).find((x) => n >= x.from && n <= x.to)!;
  const day = fmt(n, { weekday: 'long' });
  const start = s.id === 'lent' ? s.from + 4 : s.from; // weeks of Lent count from its first Sunday
  const wk = Math.floor((n - start) / 7) + 1;
  let line = s.name;
  if (s.id === 'advent' || s.id === 'easter' || (s.id === 'lent' && n >= start)) line = `${day} in the ${ORD[wk]} week of ${s.name}`;
  if (s.id === 'lent' && n < start) line = `${day} at the start of Lent`;
  if (s.id === 'holy-week') line = `${day} of Holy Week`;
  if (s.id === 'christmas') line = `The ${n - s.from + 1}${['th', 'st', 'nd', 'rd'][n - s.from + 1] ?? 'th'} day of Christmas`;
  if (n === s.from + 49 && s.id === 'easter') line = 'The Day of Pentecost';
  return { ...s, line };
}
