import { BOOKS } from '@/lib/books';
import type { SymbolId } from '@/components/Symbol';

/** One line on each of the 66 books, in Bible order. */
const GUIDE = `Creation, the first families and God’s promise to Abraham.
God rescues Israel from Egypt and gives the commandments.
Laws for worship and for living as a holy people.
Forty years in the wilderness, with much complaining and mercy.
Moses’ farewell speeches before the promised land.
Israel enters the land under Joshua.
A downward spiral, and the unlikely leaders God used.
Loyalty and redemption in a time of famine.
Samuel, Saul and the rise of David.
David’s reign, with its triumphs and terrible failures.
Solomon’s temple, a divided kingdom and the prophet Elijah.
The fall of both kingdoms, and the prophet Elisha.
David’s story told again for people home from exile.
The kings of Judah, from Solomon to the exile.
The people return and rebuild the temple.
The walls of Jerusalem go up again.
A queen risks her life to save her people.
Why do good people suffer? A long and honest argument.
Songs and prayers for every state of the heart.
Practical wisdom for ordinary days.
A search for meaning “under the sun”.
A love poem.
Judgment, comfort and the promise of a suffering servant.
A reluctant prophet warns a city that will not listen.
Five poems of grief over fallen Jerusalem.
Strange visions, dry bones and a new heart.
Faithfulness in a foreign court, and visions of the future.
A prophet’s painful marriage shows God’s faithful love.
Locusts, repentance and the promise of the Spirit.
Let justice roll down like water.
A short warning to proud neighbors.
A runaway prophet and a merciful God.
Do justice, love mercy, walk humbly.
The end of a cruel empire.
A prophet questions God and learns to trust.
A day of judgment, and a God who sings over his people.
Finish building the temple.
Visions of hope and a king riding on a donkey.
A tired people called back to their first love.
Jesus as the promised king, with the Sermon on the Mount.
The shortest Gospel, fast and full of action.
Jesus and the outsiders, told with care by a careful writer.
Signs, long conversations and “I am” sayings.
The Spirit sends the church from Jerusalem to Rome.
Paul’s fullest explanation of the good news.
Sorting out a gifted and messy church.
Strength made perfect in weakness.
Freedom in Christ, and the fruit of the Spirit.
One new family, and the armor of God.
A joyful letter written from prison.
Christ above everything.
Encouragement for a young church waiting for Jesus.
Stay steady, and keep working.
Advice for a young pastor.
Paul’s last letter. Keep the faith.
Setting up healthy churches on Crete.
A plea for an enslaved man to be welcomed as a brother.
Jesus is greater, so do not give up.
Faith that shows itself in what you do.
Hope for people who suffer for their faith.
Watch out for false teachers, and keep growing.
God is love, so love one another.
Walk in truth and love.
A note about hospitality.
Contend for the faith.
Visions of worship, evil defeated and all things made new.`.split('\n');
export const BOOK_GUIDE = new Map(BOOKS.map((b, i) => [b.id, GUIDE[i]]));
export const BOOK_GROUPS: { name: string; from: number; to: number }[] = [
  { name: 'The Law', from: 1, to: 5 }, { name: 'History', from: 6, to: 17 }, { name: 'Poetry and wisdom', from: 18, to: 22 }, { name: 'The prophets', from: 23, to: 39 },
  { name: 'The Gospels and Acts', from: 40, to: 44 }, { name: 'Letters', from: 45, to: 65 }, { name: 'Revelation', from: 66, to: 66 },
];

export type NameOfGod = { name: string; lang: string; means: string; ref: string; note: string };
export const NAMES: { group: string; items: NameOfGod[] }[] = [
  { group: 'God in the Old Testament', items: [
    { name: 'Elohim', lang: 'Hebrew', means: 'God, mighty creator', ref: 'Genesis 1:1', note: 'The first name for God in the Bible.' },
    { name: 'YHWH', lang: 'Hebrew', means: 'I AM; the LORD', ref: 'Exodus 3:14-15', note: 'The personal name God gave Moses. English Bibles print it as LORD in capitals.' },
    { name: 'Adonai', lang: 'Hebrew', means: 'Lord, master', ref: 'Psalm 8:1', note: 'Jewish readers say this aloud in place of the holy name.' },
    { name: 'El Shaddai', lang: 'Hebrew', means: 'God Almighty', ref: 'Genesis 17:1', note: 'God used it when he renewed his promise to Abraham.' },
    { name: 'El Elyon', lang: 'Hebrew', means: 'God Most High', ref: 'Genesis 14:18-20', note: 'Melchizedek blessed Abram in this name.' },
    { name: 'El Roi', lang: 'Hebrew', means: 'The God who sees me', ref: 'Genesis 16:13', note: 'Hagar, alone in the desert, gave God this name.' },
    { name: 'El Olam', lang: 'Hebrew', means: 'The everlasting God', ref: 'Genesis 21:33', note: 'Abraham planted a tree and called on this name.' },
    { name: 'YHWH Yireh', lang: 'Hebrew', means: 'The LORD will provide', ref: 'Genesis 22:14', note: 'Often written Jehovah Jireh.' },
    { name: 'YHWH Rapha', lang: 'Hebrew', means: 'The LORD who heals you', ref: 'Exodus 15:26', note: 'Spoken after bitter water was made sweet.' },
    { name: 'YHWH Nissi', lang: 'Hebrew', means: 'The LORD is my banner', ref: 'Exodus 17:15', note: 'The name Moses gave an altar after a battle.' },
    { name: 'YHWH Shalom', lang: 'Hebrew', means: 'The LORD is peace', ref: 'Judges 6:24', note: 'Gideon’s altar, built when he was afraid.' },
    { name: 'YHWH Sabaoth', lang: 'Hebrew', means: 'The LORD of hosts', ref: '1 Samuel 1:3', note: 'Lord of the armies of heaven.' },
    { name: 'YHWH Rohi', lang: 'Hebrew', means: 'The LORD is my shepherd', ref: 'Psalm 23:1', note: 'The best-known psalm opens with it.' },
    { name: 'YHWH Tsidkenu', lang: 'Hebrew', means: 'The LORD our righteousness', ref: 'Jeremiah 23:6', note: 'A name for the coming king.' },
    { name: 'YHWH Shammah', lang: 'Hebrew', means: 'The LORD is there', ref: 'Ezekiel 48:35', note: 'The name of the restored city, and the last words of Ezekiel.' },
    { name: 'Ancient of Days', lang: 'Aramaic', means: 'The eternal judge', ref: 'Daniel 7:9', note: 'From Daniel’s vision of the throne.' },
    { name: 'Rock', lang: 'Hebrew: Tsur', means: 'Firm and unmoving', ref: 'Deuteronomy 32:4', note: 'A favorite word in the Psalms as well.' },
  ] },
  { group: 'Jesus', items: [
    { name: 'Jesus', lang: 'Hebrew: Yeshua', means: 'The LORD saves', ref: 'Matthew 1:21', note: 'The angel told Joseph what to name him, and why.' },
    { name: 'Christ', lang: 'Greek: Christos', means: 'Messiah, the anointed one', ref: 'Matthew 16:16', note: 'It is a title, not a surname.' },
    { name: 'Immanuel', lang: 'Hebrew', means: 'God with us', ref: 'Matthew 1:23', note: 'Matthew quotes Isaiah 7.' },
    { name: 'The Word', lang: 'Greek: Logos', means: 'God’s self-expression', ref: 'John 1:1', note: 'John’s name for the Son before Bethlehem.' },
    { name: 'Lamb of God', lang: 'Greek', means: 'The one who takes away sin', ref: 'John 1:29', note: 'John the Baptist pointed to him with these words.' },
    { name: 'Son of Man', lang: 'Aramaic and Greek', means: 'A human being, and Daniel’s heavenly king', ref: 'Mark 10:45', note: 'Jesus’ favorite name for himself.' },
    { name: 'Bread of Life', lang: 'Greek', means: 'He satisfies the deepest hunger', ref: 'John 6:35', note: 'One of seven “I am” sayings in John.' },
    { name: 'Light of the World', lang: 'Greek', means: 'He shows the way', ref: 'John 8:12', note: 'Said in the temple at a feast of lights.' },
    { name: 'Good Shepherd', lang: 'Greek', means: 'He lays down his life for the sheep', ref: 'John 10:11', note: 'The earliest Christian art often shows him this way.' },
    { name: 'The Resurrection and the Life', lang: 'Greek', means: 'Lord over death', ref: 'John 11:25', note: 'Said to Martha before he raised her brother.' },
    { name: 'The Way, the Truth and the Life', lang: 'Greek', means: 'The road to the Father', ref: 'John 14:6', note: 'His answer when Thomas asked for directions.' },
    { name: 'The True Vine', lang: 'Greek', means: 'The source of life', ref: 'John 15:1', note: 'Branches live by staying joined to it.' },
    { name: 'Prince of Peace', lang: 'Hebrew: Sar Shalom', means: 'Ruler who brings wholeness', ref: 'Isaiah 9:6', note: 'Heard every Christmas.' },
    { name: 'Alpha and Omega', lang: 'Greek', means: 'The first and the last', ref: 'Revelation 22:13', note: 'The first and last letters of the Greek alphabet.' },
    { name: 'King of kings', lang: 'Greek', means: 'Ruler over every ruler', ref: 'Revelation 19:16', note: 'John sees it written on his robe.' },
  ] },
  { group: 'The Holy Spirit, and the Father', items: [
    { name: 'Ruach', lang: 'Hebrew', means: 'Spirit, breath, wind', ref: 'Genesis 1:2', note: 'One word for all three.' },
    { name: 'Paraclete', lang: 'Greek: Parakletos', means: 'Helper, comforter, advocate', ref: 'John 14:26', note: 'Someone called to stand beside you.' },
    { name: 'Spirit of Truth', lang: 'Greek', means: 'The one who guides us', ref: 'John 16:13', note: 'Promised on the night before Jesus died.' },
    { name: 'Abba', lang: 'Aramaic', means: 'Father', ref: 'Romans 8:15', note: 'The warm family word Jesus used in Gethsemane.' },
  ] },
];

export type Topic = { id: string; name: string; symbol: SymbolId; intro: string; items: [string, string][]; ref: string };
export const BASICS: Topic[] = [
  { id: 'story', name: 'The Bible’s story in six steps', symbol: 'book', ref: 'Luke 24:27', intro: 'The Bible is a library of 66 books written over many centuries. Together they tell one story.', items: [['Creation', 'God makes a good world and people in his image.'], ['Fall', 'People turn from God, and everything is affected.'], ['Israel', 'God chooses one family to bless every nation.'], ['Jesus', 'God comes in person, dies and rises again.'], ['Church', 'The Spirit sends ordinary people with good news.'], ['New creation', 'God will make all things new.']] },
  { id: 'commandments', name: 'The Ten Commandments', symbol: 'tablets', ref: 'Exodus 20', intro: 'Given to a people God had just set free. Catholics and Lutherans number them a little differently.', items: [['1', 'Have no other gods.'], ['2', 'Do not make or worship idols.'], ['3', 'Do not misuse God’s name.'], ['4', 'Keep the Sabbath day holy.'], ['5', 'Honor your father and mother.'], ['6', 'Do not murder.'], ['7', 'Do not commit adultery.'], ['8', 'Do not steal.'], ['9', 'Do not lie about your neighbor.'], ['10', 'Do not covet.']] },
  { id: 'beatitudes', name: 'The Beatitudes', symbol: 'mountain', ref: 'Matthew 5:3-12', intro: 'Jesus opened the Sermon on the Mount by calling surprising people blessed.', items: [['The poor in spirit', 'Theirs is the kingdom of heaven.'], ['Those who mourn', 'They will be comforted.'], ['The meek', 'They will inherit the earth.'], ['Those hungry for righteousness', 'They will be filled.'], ['The merciful', 'They will be shown mercy.'], ['The pure in heart', 'They will see God.'], ['The peacemakers', 'They will be called children of God.'], ['The persecuted', 'Theirs is the kingdom of heaven.']] },
  { id: 'fruit', name: 'The fruit of the Spirit', symbol: 'tree', ref: 'Galatians 5:22-23', intro: 'Paul says “fruit”, not “fruits”. They grow together, slowly, from the inside.', items: [['Love', 'Seeking another person’s good.'], ['Joy', 'Gladness that does not depend on the day.'], ['Peace', 'A settled heart, and a peacemaker’s hands.'], ['Patience', 'Being slow to anger.'], ['Kindness', 'Doing small good things.'], ['Goodness', 'Being the same person in private.'], ['Faithfulness', 'Keeping your word.'], ['Gentleness', 'Strength under control.'], ['Self-control', 'Being able to say no.']] },
  { id: 'armor', name: 'The armor of God', symbol: 'sword', ref: 'Ephesians 6:10-18', intro: 'Paul was guarded by a Roman soldier when he wrote this. Almost every piece is for defence.', items: [['Belt', 'Truth.'], ['Breastplate', 'Righteousness.'], ['Shoes', 'Readiness to bring the gospel of peace.'], ['Shield', 'Faith.'], ['Helmet', 'Salvation.'], ['Sword', 'The word of God.']] },
  { id: 'apostles', name: 'The twelve apostles', symbol: 'fish', ref: 'Matthew 10:2-4', intro: 'Fishermen, a tax collector, a political rebel and others nobody expected.', items: [['Peter', 'The fisherman who became a leader.'], ['Andrew', 'Peter’s brother, who brought him to Jesus.'], ['James, son of Zebedee', 'The first of the twelve to be martyred.'], ['John', 'James’s brother, linked with the fourth Gospel.'], ['Philip', 'He told Nathanael, “Come and see.”'], ['Bartholomew', 'Often thought to be Nathanael.'], ['Thomas', 'He doubted, then believed.'], ['Matthew', 'The tax collector.'], ['James, son of Alphaeus', 'Little is known about him.'], ['Thaddaeus', 'Also called Judas, son of James.'], ['Simon the Zealot', 'Perhaps once a revolutionary.'], ['Judas Iscariot', 'The betrayer, later replaced by Matthias.']] },
  { id: 'churches', name: 'Christian traditions', symbol: 'house', ref: 'John 17:20-23', intro: 'There are more than two billion Christians. These are the large families, described briefly.', items: [['Catholic', 'The largest church, led by the pope, with seven sacraments.'], ['Orthodox', 'Ancient churches of the East, known for icons and rich worship.'], ['Lutheran', 'From Martin Luther. Saved by grace through faith.'], ['Anglican and Episcopal', 'From the Church of England, with the Book of Common Prayer.'], ['Presbyterian and Reformed', 'From John Calvin and others, led by elders.'], ['Methodist', 'From John Wesley. Personal faith and social care.'], ['Baptist', 'Believer’s baptism and local church freedom.'], ['Pentecostal and charismatic', 'The gifts of the Holy Spirit today.'], ['Non-denominational', 'Independent churches, common in the United States.']] },
];

export const DAILY: string[] = `Psalm 119:105|John 3:16|Psalm 23:1|Proverbs 3:5|Isaiah 40:31|Philippians 4:13|Romans 8:28|Jeremiah 29:11|Matthew 11:28|Joshua 1:9|Psalm 46:1|Philippians 4:6|John 14:6|Romans 12:2|Hebrews 11:1|1 Corinthians 13:4|Psalm 37:4|1 John 4:19|Matthew 6:33|Isaiah 41:10|2 Corinthians 5:17|John 16:33|Psalm 27:1|Galatians 2:20|Lamentations 3:22|Matthew 5:9|Psalm 121:1|Revelation 21:4|Ephesians 2:8|1 Peter 5:7|Psalm 34:18|Micah 6:8|Romans 5:8|John 1:5|Psalm 118:24|Isaiah 9:6|Luke 1:37|Psalm 139:14|Matthew 5:16|John 8:12|Romans 15:13|Colossians 3:23|James 1:5|Psalm 51:10|John 15:5|Ephesians 4:32|2 Timothy 1:7|Psalm 100:5|Matthew 7:7|Isaiah 26:3|Galatians 5:22|Psalm 19:1|John 13:34|Hebrews 13:8|Proverbs 16:3|Nahum 1:7|Romans 8:38|Psalm 91:1|1 Thessalonians 5:16|John 14:27|Zephaniah 3:17|Psalm 55:22|Matthew 28:20|Hebrews 4:16|Isaiah 43:2|Psalm 103:12|John 10:10|Colossians 3:12|Psalm 62:1|2 Corinthians 12:9|Luke 6:31|Deuteronomy 31:6|Psalm 16:11|1 John 1:9|Romans 10:9|Proverbs 17:17|Psalm 90:12|John 11:25|Ephesians 3:20|Isaiah 55:8|Psalm 30:5|Mark 10:27|Hebrews 12:1|Psalm 145:18|James 4:8|Romans 12:12|John 20:29|Psalm 73:26|1 Corinthians 16:14|Habakkuk 3:18|Psalm 40:1|Acts 1:8|Exodus 14:14|1 John 3:1|Psalm 4:8|Titus 3:5|Luke 2:11|Psalm 113:3|Proverbs 18:10|2 Peter 3:9`.split('|');
