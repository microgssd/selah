import type { SymbolId } from '@/components/Symbol';

export const QUIZ_CATS: { id: string; name: string; symbol: SymbolId }[] = [
  { id: 'ot', name: 'Old Testament', symbol: 'tablets' },
  { id: 'jesus', name: 'Life of Jesus', symbol: 'manger' },
  { id: 'church', name: 'Early church', symbol: 'flame' },
  { id: 'people', name: 'People', symbol: 'crown' },
  { id: 'words', name: 'Famous words', symbol: 'book' },
  { id: 'year', name: 'Church year', symbol: 'calendar' },
];
/** Written with the right answer first; the page shuffles them. */
type Raw = [cat: string, q: string, options: [string, string, string, string], ref: string, why: string];
const Q: Raw[] = [
  ['ot', 'What did God create on the first day?', ['Light', 'The sea', 'The stars', 'Animals'], 'Genesis 1:3', 'God said, “Let there be light.” The sun, moon and stars came on day four.'],
  ['ot', 'How many days and nights did it rain in the flood?', ['40', '7', '12', '100'], 'Genesis 7:12', 'Rain fell for forty days and nights, though the water stayed much longer.'],
  ['ot', 'What was the sign of God’s promise to Noah?', ['A rainbow', 'A star', 'A pillar of fire', 'A stone altar'], 'Genesis 9:13', 'God set his bow in the clouds.'],
  ['ot', 'What does the name Isaac mean?', ['He laughs', 'Father of many', 'Prince with God', 'Gift'], 'Genesis 21:3-6', 'Sarah said, “God has brought me laughter.”'],
  ['ot', 'What did Jacob see in his dream at Bethel?', ['A ladder to heaven', 'A burning bush', 'Seven cows', 'A great fish'], 'Genesis 28:12', 'Angels were going up and down on it.'],
  ['ot', 'Which sea did the Israelites cross when they left Egypt?', ['The Red Sea', 'The Dead Sea', 'The Sea of Galilee', 'The Mediterranean'], 'Exodus 14:21-22', 'The Hebrew name can also be translated “Sea of Reeds”.'],
  ['ot', 'What food did God send in the wilderness each morning?', ['Manna', 'Figs', 'Fish', 'Barley cakes'], 'Exodus 16:31', 'It tasted like wafers made with honey.'],
  ['ot', 'On which mountain did Moses receive the commandments?', ['Sinai', 'Carmel', 'Nebo', 'Ararat'], 'Exodus 19:20', 'It is also called Horeb.'],
  ['ot', 'How many times did Israel march around Jericho on the seventh day?', ['Seven', 'Once', 'Twelve', 'Three'], 'Joshua 6:15', 'They marched once a day for six days, then seven times on the last.'],
  ['ot', 'What was the secret of Samson’s strength linked to?', ['His uncut hair', 'His sword', 'His diet of honey', 'A ring'], 'Judges 16:17', 'It was a sign of his Nazirite vow to God.'],
  ['ot', 'How many stones did David pick from the stream?', ['Five', 'One', 'Seven', 'Three'], '1 Samuel 17:40', 'He needed only one of them.'],
  ['ot', 'What did Solomon ask God for?', ['Wisdom', 'Riches', 'Long life', 'Victory'], '1 Kings 3:9', 'He asked for an understanding heart, and God added riches too.'],
  ['ot', 'Which book has the most chapters?', ['Psalms', 'Isaiah', 'Genesis', 'Jeremiah'], 'Psalm 150', 'There are 150 psalms.'],
  ['ot', 'Which city did God send Jonah to?', ['Nineveh', 'Babylon', 'Tyre', 'Damascus'], 'Jonah 1:2', 'It was a great city of the Assyrians, in modern Iraq.'],
  ['ot', 'Which two Old Testament books are named after women?', ['Ruth and Esther', 'Deborah and Ruth', 'Esther and Sarah', 'Miriam and Ruth'], 'Ruth 1:1', 'Both women showed great courage far from safety.'],
  ['ot', 'Who was thrown into the furnace with Shadrach and Meshach?', ['Abednego', 'Daniel', 'Ezekiel', 'Nehemiah'], 'Daniel 3:23', 'The king then saw a fourth figure walking in the fire.'],
  ['ot', 'What did Nehemiah go back to Jerusalem to rebuild?', ['The city walls', 'The ark', 'The palace', 'The aqueduct'], 'Nehemiah 2:17', 'The people finished in fifty-two days.'],
  ['ot', 'What is the last book of the Old Testament in Christian Bibles?', ['Malachi', 'Zechariah', 'Daniel', 'Micah'], 'Malachi 4:5-6', 'It ends with a promise to send Elijah.'],

  ['jesus', 'In which town was Jesus born?', ['Bethlehem', 'Nazareth', 'Jerusalem', 'Capernaum'], 'Luke 2:4-7', 'Micah had named it centuries earlier.'],
  ['jesus', 'Which of these was not a gift from the wise men?', ['Silver', 'Gold', 'Frankincense', 'Myrrh'], 'Matthew 2:11', 'The gifts were gold, frankincense and myrrh.'],
  ['jesus', 'How old was Jesus when his parents found him in the temple?', ['Twelve', 'Eight', 'Fifteen', 'Thirty'], 'Luke 2:42', 'He was listening to the teachers and asking questions.'],
  ['jesus', 'Who baptized Jesus?', ['John', 'Peter', 'Andrew', 'Nicodemus'], 'Matthew 3:13', 'John the Baptist baptized him in the Jordan.'],
  ['jesus', 'Where did Jesus turn water into wine?', ['Cana', 'Bethany', 'Jericho', 'Sychar'], 'John 2:1-11', 'John calls it the first of his signs.'],
  ['jesus', 'How many disciples did Jesus choose as apostles?', ['Twelve', 'Ten', 'Seven', 'Seventy'], 'Mark 3:14', 'Twelve matched the twelve tribes of Israel.'],
  ['jesus', 'What did the boy give Jesus to feed the crowd?', ['Five loaves and two fish', 'Two loaves and five fish', 'Seven loaves', 'A basket of figs'], 'John 6:9', 'They were small barley loaves, the bread of poor people.'],
  ['jesus', 'Who climbed a tree to see Jesus?', ['Zacchaeus', 'Bartimaeus', 'Lazarus', 'Matthew'], 'Luke 19:4', 'He was a short tax collector in Jericho.'],
  ['jesus', 'Whom did Jesus raise after four days in the tomb?', ['Lazarus', 'Jairus’s daughter', 'Stephen', 'Tabitha'], 'John 11:39-44', 'He was the brother of Mary and Martha.'],
  ['jesus', 'What did Jesus ride into Jerusalem?', ['A young donkey', 'A white horse', 'A camel', 'A chariot'], 'John 12:14-15', 'It fulfilled the words of Zechariah.'],
  ['jesus', 'Where did Jesus pray on the night he was arrested?', ['Gethsemane', 'Golgotha', 'Bethesda', 'Mount Tabor'], 'Matthew 26:36', 'The name means “oil press”.'],
  ['jesus', 'How many times did Peter deny knowing Jesus?', ['Three', 'Once', 'Seven', 'Twice'], 'Luke 22:61', 'Later Jesus asked him three times, “Do you love me?”'],
  ['jesus', 'Who helped carry Jesus’ cross?', ['Simon of Cyrene', 'Joseph of Arimathea', 'John', 'Barabbas'], 'Luke 23:26', 'Cyrene was in what is now Libya.'],
  ['jesus', 'In John’s Gospel, who first saw the risen Jesus?', ['Mary Magdalene', 'Peter', 'Thomas', 'John'], 'John 20:14-18', 'She thought he was the gardener until he said her name.'],

  ['church', 'What did the Spirit look like at Pentecost?', ['Tongues of fire', 'A cloud', 'A bright star', 'A river'], 'Acts 2:3', 'The believers also heard a sound like a rushing wind.'],
  ['church', 'About how many people were baptized at Pentecost?', ['3,000', '120', '500', '12,000'], 'Acts 2:41', 'It happened after Peter’s sermon.'],
  ['church', 'Who was the first Christian martyr in Acts?', ['Stephen', 'James', 'Philip', 'Barnabas'], 'Acts 7:59-60', 'He prayed for the people who were killing him.'],
  ['church', 'Where was Saul going when he met Jesus?', ['Damascus', 'Antioch', 'Rome', 'Tarsus'], 'Acts 9:3', 'A light from heaven flashed around him.'],
  ['church', 'Where were believers first called Christians?', ['Antioch', 'Jerusalem', 'Corinth', 'Ephesus'], 'Acts 11:26', 'Antioch was in Syria, near today’s Antakya in Turkey.'],
  ['church', 'What did Lydia sell?', ['Purple cloth', 'Tents', 'Olive oil', 'Pottery'], 'Acts 16:14', 'She hosted the church at Philippi in her home.'],
  ['church', 'What trade did Paul work at?', ['Tentmaking', 'Fishing', 'Carpentry', 'Tax collecting'], 'Acts 18:3', 'He shared it with his friends Priscilla and Aquila.'],
  ['church', 'What happened at midnight when Paul and Silas sang in prison?', ['An earthquake opened the doors', 'The guard fell asleep', 'An angel led them out', 'Rain flooded the cells'], 'Acts 16:25-26', 'The jailer and his family were baptized that night.'],
  ['church', 'On which island was Paul shipwrecked?', ['Malta', 'Crete', 'Cyprus', 'Patmos'], 'Acts 28:1', 'The islanders were unusually kind to everyone from the ship.'],
  ['church', 'Which fruit of the Spirit comes first in Paul’s list?', ['Love', 'Joy', 'Peace', 'Patience'], 'Galatians 5:22', 'The list has nine parts.'],
  ['church', 'Where was John when he received the Revelation?', ['Patmos', 'Malta', 'Rome', 'Ephesus'], 'Revelation 1:9', 'It is a small Greek island.'],

  ['people', 'Who was the mother of Samuel?', ['Hannah', 'Ruth', 'Naomi', 'Elizabeth'], '1 Samuel 1:20', 'She had prayed for a child for years.'],
  ['people', 'Which judge of Israel was also a prophetess?', ['Deborah', 'Jael', 'Miriam', 'Huldah'], 'Judges 4:4', 'She held court under a palm tree.'],
  ['people', 'Who was taken to heaven in a whirlwind?', ['Elijah', 'Moses', 'Enoch', 'Elisha'], '2 Kings 2:11', 'A chariot of fire appeared, but he went up in the whirlwind.'],
  ['people', 'Who was Israel’s first king?', ['Saul', 'David', 'Solomon', 'Samuel'], '1 Samuel 10:24', 'Samuel anointed him, and later anointed David.'],
  ['people', 'Which Gospel writer was called “the beloved physician”?', ['Luke', 'Mark', 'Matthew', 'John'], 'Colossians 4:14', 'Luke also wrote Acts.'],
  ['people', 'What was Matthew’s job when Jesus called him?', ['Tax collector', 'Fisherman', 'Tentmaker', 'Shepherd'], 'Matthew 9:9', 'He got up and followed at once.'],
  ['people', 'Who was the mother of John the Baptist?', ['Elizabeth', 'Anna', 'Martha', 'Salome'], 'Luke 1:57', 'She was a relative of Mary.'],
  ['people', 'Which disciple wanted to touch Jesus’ wounds?', ['Thomas', 'Andrew', 'Philip', 'Peter'], 'John 20:25', 'His answer was, “My Lord and my God!”'],
  ['people', 'Which queen saved her people from Haman’s plot?', ['Esther', 'Vashti', 'Bathsheba', 'Athaliah'], 'Esther 7:3-4', 'Jewish people remember it each year at Purim.'],
  ['people', 'Who buried Jesus in his own new tomb?', ['Joseph of Arimathea', 'Nicodemus', 'Pilate', 'Simon Peter'], 'Matthew 27:57-60', 'John says that Nicodemus helped him.'],

  ['words', 'Finish the line: “The Lord is my shepherd; I shall not…”', ['want', 'fear', 'fall', 'sleep'], 'Psalm 23:1', 'To “want” here means to lack.'],
  ['words', 'Which verse begins, “For God so loved the world”?', ['John 3:16', 'Romans 8:28', 'John 1:1', '1 John 4:8'], 'John 3:16', 'Jesus was talking with Nicodemus at night.'],
  ['words', 'Who said, “Here am I; send me”?', ['Isaiah', 'Jeremiah', 'Jonah', 'Moses'], 'Isaiah 6:8', 'He answered after a vision of God in the temple.'],
  ['words', 'What is the shortest verse in the King James Bible?', ['“Jesus wept.”', '“Rejoice evermore.”', '“Pray without ceasing.”', '“Remember Lot’s wife.”'], 'John 11:35', 'He was at the tomb of his friend Lazarus.'],
  ['words', 'Which chapter is known as the love chapter?', ['1 Corinthians 13', 'Romans 12', 'John 14', 'Ephesians 5'], '1 Corinthians 13', 'It ends, “the greatest of these is love”.'],
  ['words', 'Who said, “Where you go I will go”?', ['Ruth', 'Rebekah', 'Peter', 'Mary'], 'Ruth 1:16', 'She said it to her mother-in-law, Naomi.'],
  ['words', 'According to Jesus, who will inherit the earth?', ['The meek', 'The strong', 'The rich', 'The wise'], 'Matthew 5:5', 'It is one of the Beatitudes.'],
  ['words', 'What does Proverbs call the beginning of knowledge?', ['The fear of the Lord', 'Silence', 'Old age', 'Study'], 'Proverbs 1:7', '“Fear” here means deep respect.'],
  ['words', 'What are the last words of the Bible about?', ['The grace of the Lord Jesus', 'The final battle', 'The temple', 'The number seven'], 'Revelation 22:21', 'The Bible ends with grace for God’s people.'],
  ['words', 'Which psalm is the longest?', ['Psalm 119', 'Psalm 23', 'Psalm 150', 'Psalm 51'], 'Psalm 119:1', 'It has 176 verses, arranged by the Hebrew alphabet.'],

  ['year', 'What does the word “Advent” mean?', ['Coming', 'Waiting', 'Winter', 'Birth'], 'Mark 13:33', 'It looks to Christ’s birth and his return.'],
  ['year', 'How many Sundays are in Advent?', ['Four', 'Three', 'Six', 'Twelve'], 'Isaiah 9:2', 'Each has its own candle on the wreath.'],
  ['year', 'What does Epiphany celebrate in Western churches?', ['The visit of the wise men', 'The empty tomb', 'The Last Supper', 'The birth of Mary'], 'Matthew 2:1', 'It is kept on January 6.'],
  ['year', 'How many days is Lent, not counting Sundays?', ['Forty', 'Thirty', 'Fifty', 'Twelve'], 'Matthew 4:2', 'It echoes Jesus’ forty days in the wilderness.'],
  ['year', 'What does “Maundy” in Maundy Thursday refer to?', ['Jesus’ new commandment', 'The month', 'A Roman coin', 'The Passover lamb'], 'John 13:34', 'It comes from the Latin word mandatum.'],
  ['year', 'How many days after Easter is Ascension Day?', ['39', '7', '50', '12'], 'Acts 1:3', 'Counting Easter as day one, it is the fortieth day.'],
  ['year', 'Which color do many churches use at Pentecost?', ['Red', 'White', 'Green', 'Violet'], 'Acts 2:3', 'Red is for the fire of the Holy Spirit.'],
  ['year', 'On which date is Reformation Day?', ['October 31', 'November 1', 'September 14', 'December 6'], 'Romans 1:17', 'Luther sent out his theses on that day in 1517.'],
];

export type Question = { id: number; cat: string; q: string; options: string[]; answer: number; ref: string; why: string };

/** A small seeded shuffle, so everyone gets the same daily quiz. */
export function shuffle<T>(xs: T[], seed: number): T[] {
  const a = [...xs];
  let s = (seed * 2654435761) >>> 0 || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const QUESTION_COUNT = Q.length;
export function questions(cat: string | null, seed: number, n: number): Question[] {
  const pool = Q.map((x, id) => ({ x, id })).filter(({ x }) => !cat || x[0] === cat);
  return shuffle(pool, seed + 7).slice(0, n).map(({ x, id }) => {
    const options = shuffle(x[2], seed * 31 + id + 1);
    return { id, cat: x[0], q: x[1], options, answer: options.indexOf(x[2][0]), ref: x[3], why: x[4] };
  });
}
export const ALL_RAW = Q;
