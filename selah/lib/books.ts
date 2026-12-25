// Canonical 66-book list (Protestant order). Generated from the KJV data.
export type Book = {
  id: number;
  osis: string;
  name: string;
  slug: string;
  testament: 'OT' | 'NT';
  chapters: number;
  aliases: string[];
};

export const BOOKS: Book[] = [
  { id: 1, osis: "Gen", name: "Genesis", slug: "genesis", testament: "OT", chapters: 50, aliases: ["gen", "ge", "gn"] },
  { id: 2, osis: "Exod", name: "Exodus", slug: "exodus", testament: "OT", chapters: 40, aliases: ["exod", "exo", "ex"] },
  { id: 3, osis: "Lev", name: "Leviticus", slug: "leviticus", testament: "OT", chapters: 27, aliases: ["lev", "le", "lv"] },
  { id: 4, osis: "Num", name: "Numbers", slug: "numbers", testament: "OT", chapters: 36, aliases: ["num", "nu", "nm"] },
  { id: 5, osis: "Deut", name: "Deuteronomy", slug: "deuteronomy", testament: "OT", chapters: 34, aliases: ["deut", "deu", "dt"] },
  { id: 6, osis: "Josh", name: "Joshua", slug: "joshua", testament: "OT", chapters: 24, aliases: ["josh", "jos"] },
  { id: 7, osis: "Judg", name: "Judges", slug: "judges", testament: "OT", chapters: 21, aliases: ["judg", "jdg", "jg"] },
  { id: 8, osis: "Ruth", name: "Ruth", slug: "ruth", testament: "OT", chapters: 4, aliases: ["ru", "rth"] },
  { id: 9, osis: "1Sam", name: "1 Samuel", slug: "1-samuel", testament: "OT", chapters: 31, aliases: ["1sam", "1sa", "1 sam", "i samuel"] },
  { id: 10, osis: "2Sam", name: "2 Samuel", slug: "2-samuel", testament: "OT", chapters: 24, aliases: ["2sam", "2sa", "2 sam", "ii samuel"] },
  { id: 11, osis: "1Kgs", name: "1 Kings", slug: "1-kings", testament: "OT", chapters: 22, aliases: ["1kgs", "1ki", "1 kgs", "1 kin"] },
  { id: 12, osis: "2Kgs", name: "2 Kings", slug: "2-kings", testament: "OT", chapters: 25, aliases: ["2kgs", "2ki", "2 kgs", "2 kin"] },
  { id: 13, osis: "1Chr", name: "1 Chronicles", slug: "1-chronicles", testament: "OT", chapters: 29, aliases: ["1chr", "1ch", "1 chron"] },
  { id: 14, osis: "2Chr", name: "2 Chronicles", slug: "2-chronicles", testament: "OT", chapters: 36, aliases: ["2chr", "2ch", "2 chron"] },
  { id: 15, osis: "Ezra", name: "Ezra", slug: "ezra", testament: "OT", chapters: 10, aliases: ["ezr"] },
  { id: 16, osis: "Neh", name: "Nehemiah", slug: "nehemiah", testament: "OT", chapters: 13, aliases: ["neh", "ne"] },
  { id: 17, osis: "Esth", name: "Esther", slug: "esther", testament: "OT", chapters: 10, aliases: ["esth", "est"] },
  { id: 18, osis: "Job", name: "Job", slug: "job", testament: "OT", chapters: 42, aliases: ["jb"] },
  { id: 19, osis: "Ps", name: "Psalms", slug: "psalms", testament: "OT", chapters: 150, aliases: ["ps", "psa", "psalm", "pss", "psm"] },
  { id: 20, osis: "Prov", name: "Proverbs", slug: "proverbs", testament: "OT", chapters: 31, aliases: ["prov", "pro", "pr", "prv"] },
  { id: 21, osis: "Eccl", name: "Ecclesiastes", slug: "ecclesiastes", testament: "OT", chapters: 12, aliases: ["eccl", "ecc", "qoh"] },
  { id: 22, osis: "Song", name: "Song of Solomon", slug: "song-of-solomon", testament: "OT", chapters: 8, aliases: ["song", "sos", "song of songs", "canticles", "sng"] },
  { id: 23, osis: "Isa", name: "Isaiah", slug: "isaiah", testament: "OT", chapters: 66, aliases: ["isa", "is"] },
  { id: 24, osis: "Jer", name: "Jeremiah", slug: "jeremiah", testament: "OT", chapters: 52, aliases: ["jer", "je"] },
  { id: 25, osis: "Lam", name: "Lamentations", slug: "lamentations", testament: "OT", chapters: 5, aliases: ["lam", "la"] },
  { id: 26, osis: "Ezek", name: "Ezekiel", slug: "ezekiel", testament: "OT", chapters: 48, aliases: ["ezek", "eze", "ezk"] },
  { id: 27, osis: "Dan", name: "Daniel", slug: "daniel", testament: "OT", chapters: 12, aliases: ["dan", "da", "dn"] },
  { id: 28, osis: "Hos", name: "Hosea", slug: "hosea", testament: "OT", chapters: 14, aliases: ["hos", "ho"] },
  { id: 29, osis: "Joel", name: "Joel", slug: "joel", testament: "OT", chapters: 3, aliases: ["jl"] },
  { id: 30, osis: "Amos", name: "Amos", slug: "amos", testament: "OT", chapters: 9, aliases: ["am"] },
  { id: 31, osis: "Obad", name: "Obadiah", slug: "obadiah", testament: "OT", chapters: 1, aliases: ["obad", "ob"] },
  { id: 32, osis: "Jonah", name: "Jonah", slug: "jonah", testament: "OT", chapters: 4, aliases: ["jon", "jnh"] },
  { id: 33, osis: "Mic", name: "Micah", slug: "micah", testament: "OT", chapters: 7, aliases: ["mic", "mi"] },
  { id: 34, osis: "Nah", name: "Nahum", slug: "nahum", testament: "OT", chapters: 3, aliases: ["nah", "na"] },
  { id: 35, osis: "Hab", name: "Habakkuk", slug: "habakkuk", testament: "OT", chapters: 3, aliases: ["hab", "hb"] },
  { id: 36, osis: "Zeph", name: "Zephaniah", slug: "zephaniah", testament: "OT", chapters: 3, aliases: ["zeph", "zep"] },
  { id: 37, osis: "Hag", name: "Haggai", slug: "haggai", testament: "OT", chapters: 2, aliases: ["hag", "hg"] },
  { id: 38, osis: "Zech", name: "Zechariah", slug: "zechariah", testament: "OT", chapters: 14, aliases: ["zech", "zec"] },
  { id: 39, osis: "Mal", name: "Malachi", slug: "malachi", testament: "OT", chapters: 4, aliases: ["mal"] },
  { id: 40, osis: "Matt", name: "Matthew", slug: "matthew", testament: "NT", chapters: 28, aliases: ["matt", "mat", "mt"] },
  { id: 41, osis: "Mark", name: "Mark", slug: "mark", testament: "NT", chapters: 16, aliases: ["mrk", "mk", "mr"] },
  { id: 42, osis: "Luke", name: "Luke", slug: "luke", testament: "NT", chapters: 24, aliases: ["luk", "lk"] },
  { id: 43, osis: "John", name: "John", slug: "john", testament: "NT", chapters: 21, aliases: ["jn", "jhn", "joh"] },
  { id: 44, osis: "Acts", name: "Acts", slug: "acts", testament: "NT", chapters: 28, aliases: ["act", "ac"] },
  { id: 45, osis: "Rom", name: "Romans", slug: "romans", testament: "NT", chapters: 16, aliases: ["rom", "ro", "rm"] },
  { id: 46, osis: "1Cor", name: "1 Corinthians", slug: "1-corinthians", testament: "NT", chapters: 16, aliases: ["1cor", "1co", "1 cor"] },
  { id: 47, osis: "2Cor", name: "2 Corinthians", slug: "2-corinthians", testament: "NT", chapters: 13, aliases: ["2cor", "2co", "2 cor"] },
  { id: 48, osis: "Gal", name: "Galatians", slug: "galatians", testament: "NT", chapters: 6, aliases: ["gal", "ga"] },
  { id: 49, osis: "Eph", name: "Ephesians", slug: "ephesians", testament: "NT", chapters: 6, aliases: ["eph", "ephes"] },
  { id: 50, osis: "Phil", name: "Philippians", slug: "philippians", testament: "NT", chapters: 4, aliases: ["phil", "php", "pp"] },
  { id: 51, osis: "Col", name: "Colossians", slug: "colossians", testament: "NT", chapters: 4, aliases: ["col", "co"] },
  { id: 52, osis: "1Thess", name: "1 Thessalonians", slug: "1-thessalonians", testament: "NT", chapters: 5, aliases: ["1thess", "1th", "1 thess"] },
  { id: 53, osis: "2Thess", name: "2 Thessalonians", slug: "2-thessalonians", testament: "NT", chapters: 3, aliases: ["2thess", "2th", "2 thess"] },
  { id: 54, osis: "1Tim", name: "1 Timothy", slug: "1-timothy", testament: "NT", chapters: 6, aliases: ["1tim", "1ti", "1 tim"] },
  { id: 55, osis: "2Tim", name: "2 Timothy", slug: "2-timothy", testament: "NT", chapters: 4, aliases: ["2tim", "2ti", "2 tim"] },
  { id: 56, osis: "Titus", name: "Titus", slug: "titus", testament: "NT", chapters: 3, aliases: ["tit", "ti"] },
  { id: 57, osis: "Phlm", name: "Philemon", slug: "philemon", testament: "NT", chapters: 1, aliases: ["phlm", "phm", "philem"] },
  { id: 58, osis: "Heb", name: "Hebrews", slug: "hebrews", testament: "NT", chapters: 13, aliases: ["heb"] },
  { id: 59, osis: "Jas", name: "James", slug: "james", testament: "NT", chapters: 5, aliases: ["jas", "jm"] },
  { id: 60, osis: "1Pet", name: "1 Peter", slug: "1-peter", testament: "NT", chapters: 5, aliases: ["1pet", "1pe", "1 pet", "1pt"] },
  { id: 61, osis: "2Pet", name: "2 Peter", slug: "2-peter", testament: "NT", chapters: 3, aliases: ["2pet", "2pe", "2 pet", "2pt"] },
  { id: 62, osis: "1John", name: "1 John", slug: "1-john", testament: "NT", chapters: 5, aliases: ["1jn", "1jo", "1 jn", "1john"] },
  { id: 63, osis: "2John", name: "2 John", slug: "2-john", testament: "NT", chapters: 1, aliases: ["2jn", "2jo", "2 jn", "2john"] },
  { id: 64, osis: "3John", name: "3 John", slug: "3-john", testament: "NT", chapters: 1, aliases: ["3jn", "3jo", "3 jn", "3john"] },
  { id: 65, osis: "Jude", name: "Jude", slug: "jude", testament: "NT", chapters: 1, aliases: ["jud", "jd"] },
  { id: 66, osis: "Rev", name: "Revelation", slug: "revelation", testament: "NT", chapters: 22, aliases: ["rev", "re", "revelations", "apocalypse"] },
];

export const BOOK_BY_ID = new Map(BOOKS.map((b) => [b.id, b]));
export const BOOK_BY_SLUG = new Map(BOOKS.map((b) => [b.slug, b]));
