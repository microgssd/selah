import { advent, dn, easter, nth, pascha, ymd, type Colour, type Day } from '@/lib/church-year';
import type { SymbolId } from '@/components/Symbol';

export type HolyDay = {
  slug: string;
  name: string;
  date: (y: number) => Day;
  when: string;
  kind: 'feast' | 'fast' | 'saint' | 'special';
  major?: boolean;
  colour: Colour;
  symbol: SymbolId;
  short: string;
  about: string[];
  keep: string[];
  read: string[];
  prayer: string;
  who?: string;
};

const E = (n: number) => (y: number) => easter(y) + n;
const F = (m: number, d: number) => (y: number) => dn(y, m, d);

export const DAYS: HolyDay[] = [
  {
    slug: 'advent-sunday', name: 'First Sunday of Advent', date: advent, when: 'The fourth Sunday before Christmas', kind: 'feast', major: true, colour: 'violet', symbol: 'wreath',
    short: 'The church year begins, in the dark, with one candle.',
    about: ['Advent means “coming”. For four weeks Christians look back to the birth of Jesus and forward to his return.', 'The season starts quietly on purpose. Waiting is part of the story: Israel waited centuries for the Messiah, and the church still waits for all things to be made new.'],
    keep: ['Light the first candle of an Advent wreath at dinner.', 'Open an Advent calendar or start a daily Luke reading.', 'Choose one thing to do more slowly until Christmas.'],
    read: ['Isaiah 2:1-5', 'Romans 13:11-14', 'Mark 13:33-37'],
    prayer: 'Lord Jesus, light of the world, we begin in the dark and we wait for you. Wake us up. Clear a space in our hearts, and find us ready when you come. Amen.',
  },
  {
    slug: 'st-nicholas', name: 'St Nicholas Day', date: F(12, 6), when: 'December 6', kind: 'saint', colour: 'white', symbol: 'heart',
    short: 'The generous bishop behind the Santa Claus story.',
    about: ['Nicholas was a bishop of Myra, in what is now Turkey, in the fourth century. The best-loved story about him says he secretly gave gold to a father who could not provide for his three daughters.', 'Children in many countries leave out shoes the night before and find sweets, coins or oranges in the morning.'],
    keep: ['Put a small treat in each other’s shoes overnight.', 'Give something in secret today.'],
    read: ['Matthew 6:1-4', '2 Corinthians 9:6-8'],
    prayer: 'Generous God, thank you for people who give without being seen. Make me quick to notice need and quiet about helping. Amen.',
  },
  {
    slug: 'immaculate-conception', name: 'Immaculate Conception', date: F(12, 8), when: 'December 8', kind: 'feast', colour: 'white', symbol: 'flower',
    short: 'Catholics honor Mary, prepared by grace from the start of her life.',
    about: ['This feast is about Mary’s own beginning, not the conception of Jesus. Catholic teaching holds that God kept her free from original sin from the first moment of her life.', 'It is a holy day of obligation for Catholics in the United States, whose bishops named Mary patroness of the country under this title. Protestants and Orthodox Christians do not hold this teaching in the same form.'],
    keep: ['Catholics attend Mass.', 'Read the angel’s greeting to Mary.'],
    read: ['Luke 1:26-38'], who: 'Catholic',
    prayer: 'God of grace, you called Mary and she said yes. Give me her trust, so that I too can answer you with my whole life. Amen.',
  },
  {
    slug: 'christmas-eve', name: 'Christmas Eve', date: F(12, 24), when: 'December 24', kind: 'feast', major: true, colour: 'violet', symbol: 'candle',
    short: 'Candlelight, carols and the last hours of waiting.',
    about: ['The evening before Christmas is a vigil, a night of watching. Many churches hold candlelight services or a midnight service that crosses into Christmas Day.', 'Luke’s story happens at night: shepherds on a hillside, a sudden light and an announcement meant for ordinary working people.'],
    keep: ['Go to a candlelight or midnight service.', 'Read Luke 2 aloud before bed.', 'Light the center candle of the Advent wreath.'],
    read: ['Isaiah 9:2-7', 'Luke 2:1-14', 'Titus 2:11-14'],
    prayer: 'Holy God, on this night you came close. Quiet our house and our hurry. Let us hear again the good news of great joy, and carry it to someone who needs it. Amen.',
  },
  {
    slug: 'christmas', name: 'Christmas Day', date: F(12, 25), when: 'December 25', kind: 'feast', major: true, colour: 'white', symbol: 'manger',
    short: 'The Word became flesh and lived among us.',
    about: ['Christians celebrate the incarnation: God the Son became a human being, born to Mary in Bethlehem and laid in a feeding trough.', 'The Bible does not give a date for Jesus’ birth. The church in Rome was keeping December 25 by the fourth century. Christmas lasts twelve days, until the eve of Epiphany.'],
    keep: ['Worship with your church or your family.', 'Set a place, or make a call, for someone who is alone.', 'Keep the lights and music going for all twelve days.'],
    read: ['Luke 2:1-20', 'John 1:1-14', 'Hebrews 1:1-6'],
    prayer: 'Lord Jesus, you were born in a borrowed place so that we could be at home with God. Thank you for coming. Be born in us today. Amen.',
  },
  {
    slug: 'new-years-eve', name: 'Watch Night', date: F(12, 31), when: 'December 31', kind: 'special', colour: 'white', symbol: 'clock',
    short: 'Pray the old year out and the new year in.',
    about: ['Moravian and Methodist Christians held watch night services in the eighteenth century to review the year and renew their promises to God.', 'In Black American churches the night has a deeper memory. On December 31, 1862, people gathered to wait for the Emancipation Proclamation to take effect at midnight.'],
    keep: ['Write down three things to thank God for from this year.', 'Pray in silence through the last minutes before midnight.'],
    read: ['Psalm 90', 'Lamentations 3:22-26'],
    prayer: 'Eternal God, this year is in your hands now. Forgive what was wrong, heal what was hurt and keep what was good. Go ahead of us into the new year. Amen.',
  },
  {
    slug: 'holy-name', name: 'New Year’s Day and Holy Name', date: F(1, 1), when: 'January 1', kind: 'feast', colour: 'white', symbol: 'spark',
    short: 'Eight days old, the child is named Jesus.',
    about: ['Luke says Jesus was circumcised and named on the eighth day. The name means “the Lord saves”.', 'Anglicans and Lutherans keep this as the Holy Name of Jesus. Catholics keep it as the Solemnity of Mary, Mother of God, and also as a day of prayer for peace.'],
    keep: ['Begin a Bible reading plan.', 'Pray for peace in one particular place.'],
    read: ['Luke 2:15-21', 'Numbers 6:22-27', 'Philippians 2:5-11'],
    prayer: 'Lord Jesus, your name means that you save. I put this new year under your name: my work, my home and everyone I love. Amen.',
  },
  {
    slug: 'epiphany', name: 'Epiphany', date: F(1, 6), when: 'January 6', kind: 'feast', major: true, colour: 'white', symbol: 'star',
    short: 'A star leads travelers from the east to the child.',
    about: ['Epiphany means “showing”. The wise men were not from Israel, so their visit shows that Jesus came for every nation.', 'Matthew does not say there were three of them. That idea comes from the three gifts: gold, frankincense and myrrh. In many US Catholic dioceses the feast is moved to the nearest Sunday.'],
    keep: ['Chalk your door: 20 + C + M + B + the year.', 'Bake a kings’ cake with a hidden bean.', 'Take down the Christmas decorations tonight or tomorrow.'],
    read: ['Matthew 2:1-12', 'Isaiah 60:1-6'],
    prayer: 'God of every nation, you led the wise men by a star. Lead me by the light I have, and bring me to Jesus. Amen.',
  },
  {
    slug: 'orthodox-christmas', name: 'Orthodox Christmas', date: F(1, 7), when: 'January 7', kind: 'feast', colour: 'white', symbol: 'manger',
    short: 'Christmas Day on the older Julian calendar.',
    about: ['Some Orthodox churches, including the Russian, Serbian and Georgian churches, keep the Julian calendar for their feasts. Its December 25 now falls on January 7.', 'Other Orthodox churches, such as the Greek church and the Orthodox Church in America, celebrate on December 25.'],
    keep: ['Greet Orthodox friends with “Christ is born!” The answer is “Glorify him!”'],
    read: ['Matthew 2:1-12', 'Galatians 4:4-7'], who: 'Some Orthodox churches',
    prayer: 'Christ our God, your birth has shone on the world like light. Bless your people of every tradition who praise you today. Amen.',
  },
  {
    slug: 'baptism-of-the-lord', name: 'Baptism of the Lord', date: (y) => { const e = dn(y, 1, 6); return e + (7 - ymd(e).w); }, when: 'The Sunday after January 6', kind: 'feast', colour: 'white', symbol: 'drop',
    short: 'Jesus steps into the Jordan and a voice says, “my beloved Son.”',
    about: ['Jesus asked John to baptize him at the start of his public work. The Father spoke, and the Spirit came down like a dove.', 'It is a good day to remember your own baptism, or to think about being baptized.'],
    keep: ['Find out the date of your baptism and mark it.', 'Touch water and thank God for new life.'],
    read: ['Matthew 3:13-17', 'Romans 6:3-4'],
    prayer: 'Father, you called Jesus your beloved Son. Help me believe that I am loved before I have done anything to earn it. Amen.',
  },
  {
    slug: 'mlk-day', name: 'Martin Luther King Jr. Day', date: (y) => nth(y, 1, 1, 3), when: 'The third Monday of January', kind: 'special', colour: 'red', symbol: 'dove',
    short: 'A Baptist pastor who preached justice and love of enemies.',
    about: ['Dr King was a minister before he was a national figure, and his work for civil rights grew from the prophets and the Sermon on the Mount.', 'It is a US federal holiday and a national day of service.'],
    keep: ['Serve somewhere in your town.', 'Read Amos 5 and ask where justice is missing near you.'],
    read: ['Amos 5:21-24', 'Micah 6:6-8', 'Matthew 5:43-48'], who: 'United States',
    prayer: 'God of justice, let it roll down like water. Give us courage to do right and love strong enough to make friends of enemies. Amen.',
  },
  {
    slug: 'candlemas', name: 'Candlemas', date: F(2, 2), when: 'February 2', kind: 'feast', colour: 'white', symbol: 'candle',
    short: 'Forty days after Christmas, Jesus is brought to the temple.',
    about: ['Mary and Joseph presented Jesus in Jerusalem, where old Simeon called him “a light to lighten the Gentiles”. Churches bless candles for the year on this day.', 'Simeon’s words, the Nunc Dimittis, are still prayed every night at the close of day.'],
    keep: ['Light a candle and pray Simeon’s song.', 'Visit or call an older person.'],
    read: ['Luke 2:22-40', 'Malachi 3:1-4'],
    prayer: 'Lord, let me see your salvation as Simeon did. Make me patient in waiting and glad when you come. Amen.',
  },
  {
    slug: 'valentines-day', name: 'St Valentine’s Day', date: F(2, 14), when: 'February 14', kind: 'special', colour: 'red', symbol: 'heart',
    short: 'Named for a martyr we know little about.',
    about: ['One or more Christians named Valentine were martyred near Rome in the third century. Very little about them is certain, and the link with romance came much later, in the Middle Ages.', 'The Bible’s own picture of love is patient, kind and willing to give itself away.'],
    keep: ['Write a real letter to someone you love.', 'Remember friends for whom this day is hard.'],
    read: ['1 Corinthians 13', '1 John 4:7-12'],
    prayer: 'God, you are love. Teach me to love with patience and truth, and comfort everyone who feels unloved today. Amen.',
  },
  {
    slug: 'shrove-tuesday', name: 'Shrove Tuesday', date: E(-47), when: 'The day before Ash Wednesday', kind: 'special', colour: 'green', symbol: 'bread',
    short: 'Pancakes, Mardi Gras and a clean slate before Lent.',
    about: ['To be “shriven” is to confess and be forgiven. People also used up eggs, butter and fat before the Lenten fast, which is where pancakes and the name Mardi Gras, “Fat Tuesday”, come from.'],
    keep: ['Make pancakes for friends or neighbors.', 'Decide how you will keep Lent.', 'Burn last year’s palms if your church makes its own ashes.'],
    read: ['Psalm 51:1-12', 'Joel 2:12-14'],
    prayer: 'Merciful God, thank you for good food and good company. Clear away what I have been carrying, and make me ready for Lent. Amen.',
  },
  {
    slug: 'ash-wednesday', name: 'Ash Wednesday', date: E(-46), when: '46 days before Easter', kind: 'fast', major: true, colour: 'violet', symbol: 'cross',
    short: 'Ashes on the forehead: you are dust, and you are loved.',
    about: ['Lent begins with ashes in the shape of a cross and words from Genesis: “dust thou art, and unto dust shalt thou return.” It is an honest day about death, sin and mercy.', 'Lent lasts forty days without counting Sundays, echoing the forty days Jesus fasted in the wilderness.'],
    keep: ['Receive ashes at church.', 'Fast if you are able. Catholics aged 18 to 59 eat one full meal, and those 14 and over eat no meat.', 'Choose one thing to give up, one to take on and one to give away.'],
    read: ['Matthew 6:1-6', 'Matthew 6:16-21', 'Psalm 51', 'Genesis 3:17-19'],
    prayer: 'Almighty God, you made me from dust and you do not despise what you have made. Create in me a new heart, and walk with me through these forty days. Amen.',
  },
  {
    slug: 'world-day-of-prayer', name: 'World Day of Prayer', date: (y) => nth(y, 3, 5, 1), when: 'The first Friday of March', kind: 'special', colour: 'violet', symbol: 'globe',
    short: 'One prayer service, written by women of one country, prayed around the world.',
    about: ['Christian women in a different country prepare the service each year, and churches of many traditions pray it together on the same day.'],
    keep: ['Find a local service.', 'Pray for one country you know little about.'],
    read: ['Psalm 67', '1 Timothy 2:1-4'],
    prayer: 'God of all the earth, hear the prayers rising to you today in every language. Join us together, and answer us with peace. Amen.',
  },
  {
    slug: 'st-patrick', name: 'St Patrick’s Day', date: F(3, 17), when: 'March 17', kind: 'saint', colour: 'white', symbol: 'shamrock',
    short: 'Once enslaved in Ireland, he went back with the gospel.',
    about: ['Patrick grew up in Roman Britain and was kidnapped by raiders as a teenager. He spent about six years enslaved in Ireland before escaping. Years later he returned as a missionary bishop.', 'His own short book, the Confession, survives. The famous shamrock lesson about the Trinity is a later legend.'],
    keep: ['Pray part of St Patrick’s Breastplate.', 'Pray for someone who has wronged you.'],
    read: ['Matthew 28:18-20', 'Romans 12:17-21'],
    prayer: 'God of Patrick, you turned his captivity into a calling. Take the hardest parts of my story and use them for good. Amen.',
  },
  {
    slug: 'annunciation', name: 'Annunciation', when: 'March 25, or after Easter week when it falls near Easter', kind: 'feast', colour: 'white', symbol: 'wings',
    date: (y) => { const d = dn(y, 3, 25), e = easter(y); return d >= e - 7 && d <= e + 7 ? e + 8 : d; },
    short: 'Nine months before Christmas, an angel asks and Mary answers.',
    about: ['Gabriel tells Mary she will bear the Son of God. Her answer, “be it unto me according to thy word”, is one of the great acts of trust in Scripture.', 'When March 25 lands in Holy Week or Easter Week, Western churches move the feast to the Monday after.'],
    keep: ['Pray the Magnificat.', 'Say yes to one thing God has been asking of you.'],
    read: ['Luke 1:26-38', 'Luke 1:46-55', 'Isaiah 7:14'],
    prayer: 'Lord, let it be to me according to your word. Where I am afraid, speak peace. Where I hesitate, help me say yes. Amen.',
  },
  {
    slug: 'palm-sunday', name: 'Palm Sunday', date: E(-7), when: 'The Sunday before Easter', kind: 'feast', major: true, colour: 'red', symbol: 'palm',
    short: 'Hosannas at the gate, five days before the cross.',
    about: ['Jesus rode into Jerusalem on a donkey, as Zechariah had foretold, while crowds spread cloaks and branches on the road.', 'Many churches read the whole story of the Passion on this day, so worship moves from cheering to silence.'],
    keep: ['Wave and keep a palm branch or a palm cross.', 'Plan which Holy Week services you will attend.', 'Read one Gospel’s Passion story this week.'],
    read: ['Matthew 21:1-11', 'Zechariah 9:9', 'Psalm 118:19-29'],
    prayer: 'Hosanna, Lord Jesus. Save us. Let my praise today still be true on Friday, and let me follow you all the way. Amen.',
  },
  {
    slug: 'maundy-thursday', name: 'Maundy Thursday', date: E(-3), when: 'The Thursday before Easter', kind: 'feast', major: true, colour: 'white', symbol: 'cup',
    short: 'A meal, a basin of water and a new commandment.',
    about: ['On the night before he died, Jesus shared bread and wine with his friends and washed their feet. “Maundy” comes from the Latin mandatum, the new commandment to love one another.', 'After the evening service many churches strip the altar bare and keep watch in prayer, remembering Gethsemane.'],
    keep: ['Take communion with your church.', 'Wash someone’s feet, or do a humble job nobody sees.', 'Keep one hour of prayer tonight.'],
    read: ['John 13:1-17', '1 Corinthians 11:23-26', 'Matthew 26:36-46'],
    prayer: 'Lord Jesus, you knelt to wash feet you knew would run away. Wash me too, and teach me to love as you have loved. Amen.',
  },
  {
    slug: 'good-friday', name: 'Good Friday', date: E(-2), when: 'The Friday before Easter', kind: 'fast', major: true, colour: 'black', symbol: 'thorns',
    short: 'The cross. The day the church falls silent.',
    about: ['Jesus was tried, mocked and crucified outside Jerusalem. The Gospels say darkness covered the land from noon until three.', 'It is called good because of what it did: Christians believe that here Jesus carried the sin of the world. Many churches hold a service from noon to three with no music at the end.'],
    keep: ['Fast, or eat simply.', 'Walk the Stations of the Cross.', 'Be quiet between noon and three.'],
    read: ['John 19:16-30', 'Isaiah 53', 'Psalm 22'],
    prayer: 'Lord Jesus Christ, Son of God, you gave yourself for me. I have nothing to add. I stand here, and I thank you. Amen.',
  },
  {
    slug: 'holy-saturday', name: 'Holy Saturday', date: E(-1), when: 'The day before Easter', kind: 'fast', colour: 'black', symbol: 'tomb',
    short: 'The day in between, when nothing seems to happen.',
    about: ['Jesus’ body lay in a borrowed tomb and his friends rested on the Sabbath, not knowing what Sunday would bring.', 'After dark the Easter Vigil begins. A new fire is lit, and the story of salvation is read by candlelight.'],
    keep: ['Keep the day simple and quiet.', 'Go to an Easter Vigil after sunset.', 'Sit with someone who is grieving.'],
    read: ['Luke 23:50-56', 'Lamentations 3:19-26'],
    prayer: 'God of the silent day, be near to everyone who is waiting without an answer. Hold us until morning. Amen.',
  },
  {
    slug: 'easter', name: 'Easter Day', date: E(0), when: 'The Sunday after the first full moon of spring, by church reckoning', kind: 'feast', major: true, colour: 'white', symbol: 'sunrise',
    short: 'He is risen. He is risen indeed.',
    about: ['Early on the first day of the week, women came to the tomb and found it empty. Everything in Christian faith rests on this morning.', 'Easter is not one day but fifty, all the way to Pentecost. Every Sunday of the year is a small Easter too.'],
    keep: ['Greet each other: “Christ is risen!” “He is risen indeed!”', 'Go to a sunrise service.', 'Feast, and invite someone.'],
    read: ['John 20:1-18', 'Matthew 28:1-10', '1 Corinthians 15:1-8'],
    prayer: 'Risen Lord, the stone is rolled away. Roll away my fear as well. Fill this house with your life, today and always. Alleluia. Amen.',
  },
  {
    slug: 'orthodox-easter', name: 'Orthodox Pascha', date: pascha, when: 'Reckoned on the Julian calendar', kind: 'feast', colour: 'white', symbol: 'sunrise',
    short: 'Easter for most Orthodox Christians, sometimes on the same day, often later.',
    about: ['Orthodox churches work out Easter with the older Julian calendar, so it can fall up to five weeks after the Western date.', 'The service begins near midnight in darkness. One flame is passed from candle to candle until the church is full of light.'],
    keep: ['Greet Orthodox friends: “Christ is risen!” “Truly he is risen!”', 'Share red-dyed eggs.'],
    read: ['John 1:1-17', 'Mark 16:1-8'], who: 'Orthodox',
    prayer: 'Christ is risen, trampling down death by death, and giving life to those in the tombs. Give that life to us. Amen.',
  },
  {
    slug: 'national-day-of-prayer', name: 'National Day of Prayer', date: (y) => nth(y, 5, 4, 1), when: 'The first Thursday of May', kind: 'special', colour: 'green', symbol: 'hands',
    short: 'Americans are invited to pray for their nation.',
    about: ['Congress set up the day in 1952, and since 1988 it has fallen on the first Thursday of May. People gather at churches, schools and city halls.'],
    keep: ['Pray by name for leaders, including those you did not vote for.', 'Pray for your own town.'],
    read: ['1 Timothy 2:1-4', '2 Chronicles 7:14'], who: 'United States',
    prayer: 'God our ruler, give wisdom to those who lead and patience to those who disagree. Make us a people who do justice and love mercy. Amen.',
  },
  {
    slug: 'mothers-day', name: 'Mother’s Day', date: (y) => nth(y, 5, 0, 2), when: 'The second Sunday of May', kind: 'special', colour: 'rose', symbol: 'flower',
    short: 'A thank-you that began in a church.',
    about: ['Anna Jarvis held a memorial for her mother at a Methodist church in Grafton, West Virginia, in 1908. The day became a US observance in 1914.', 'For some people it is a day of grief or longing. Churches do well to remember them too.'],
    keep: ['Thank the women who raised you in the faith.', 'Reach out to someone who finds today hard.'],
    read: ['Proverbs 31:25-31', '2 Timothy 1:3-7', 'Isaiah 66:13'], who: 'United States, Canada and others',
    prayer: 'God who comforts us as a mother comforts her child, bless all who have mothered us. Be close to those who are missing someone today. Amen.',
  },
  {
    slug: 'ascension', name: 'Ascension Day', date: E(39), when: 'Forty days into Easter, a Thursday', kind: 'feast', major: true, colour: 'white', symbol: 'crown',
    short: 'Jesus returns to the Father and sends his friends into the world.',
    about: ['Forty days after Easter, Jesus blessed his disciples and was taken up from their sight. They went back to Jerusalem full of joy and waited for the Spirit.', 'Many US churches keep the feast on the following Sunday.'],
    keep: ['Go outside, look up and pray.', 'Begin nine days of prayer for the Holy Spirit, ending at Pentecost.'],
    read: ['Acts 1:1-11', 'Luke 24:44-53', 'Ephesians 1:15-23'],
    prayer: 'Ascended Lord, you have gone ahead of us and you have not left us. Reign over my life, and keep me at the work you gave me. Amen.',
  },
  {
    slug: 'pentecost', name: 'Pentecost', date: E(49), when: 'The fiftieth day of Easter', kind: 'feast', major: true, colour: 'red', symbol: 'flame',
    short: 'Wind, fire and good news in every language.',
    about: ['The disciples were together in Jerusalem when the Holy Spirit came with a sound like wind and tongues like fire. Visitors from many nations heard the message in their own languages.', 'It is often called the birthday of the church.'],
    keep: ['Wear red to church.', 'Hear a Bible verse in another language.', 'Pray for the gifts and the fruit of the Spirit.'],
    read: ['Acts 2:1-21', 'John 14:15-27', 'Galatians 5:22-26'],
    prayer: 'Come, Holy Spirit. Fill the hearts of your people and kindle in us the fire of your love. Send us out with courage and kindness. Amen.',
  },
  {
    slug: 'trinity-sunday', name: 'Trinity Sunday', date: E(56), when: 'The Sunday after Pentecost', kind: 'feast', colour: 'white', symbol: 'shamrock',
    short: 'One God: Father, Son and Holy Spirit.',
    about: ['Most feasts mark something God did. This one is about who God is. The word “Trinity” is not in the Bible, but the church uses it to sum up what the Bible shows: one God in three persons.'],
    keep: ['Pray slowly to the Father, the Son and the Holy Spirit.', 'Say the Nicene Creed.'],
    read: ['Matthew 28:16-20', '2 Corinthians 13:11-14', 'Isaiah 6:1-8'],
    prayer: 'Holy, holy, holy Lord, Father, Son and Holy Spirit, you are more than I can understand and closer than I can imagine. I worship you. Amen.',
  },
  {
    slug: 'corpus-christi', name: 'Corpus Christi', date: E(60), when: 'The Thursday after Trinity Sunday', kind: 'feast', colour: 'white', symbol: 'bread',
    short: 'Catholics give thanks for the body and blood of Christ.',
    about: ['The feast honors the Eucharist, often with a procession through the streets. In the United States Catholics keep it on the following Sunday.'],
    keep: ['Join a procession or spend time in prayer before the Blessed Sacrament.', 'Bring food to a pantry.'],
    read: ['John 6:51-58', '1 Corinthians 10:16-17'], who: 'Catholic, some Anglicans',
    prayer: 'Lord Jesus, bread of life, feed me with yourself, and make me willing to be broken and shared for others. Amen.',
  },
  {
    slug: 'fathers-day', name: 'Father’s Day', date: (y) => nth(y, 6, 0, 3), when: 'The third Sunday of June', kind: 'special', colour: 'green', symbol: 'anchor',
    short: 'Thank the fathers and father figures in your life.',
    about: ['The first widely known Father’s Day service was held in Spokane, Washington, in 1910. Jesus taught us to call God “our Father”, which is comfort for those whose own father was absent or unkind.'],
    keep: ['Tell a father figure one specific thing you learned from him.', 'Pray for new fathers.'],
    read: ['Psalm 103:8-14', 'Luke 15:11-24'], who: 'United States, Canada, UK and others',
    prayer: 'Our Father in heaven, thank you for men who have been patient, faithful and kind. Strengthen every father, and heal every wound left by one. Amen.',
  },
  {
    slug: 'john-the-baptist', name: 'Birth of John the Baptist', date: F(6, 24), when: 'June 24', kind: 'saint', colour: 'white', symbol: 'water',
    short: 'Six months before Christmas, the messenger is born.',
    about: ['John was born to Elizabeth and Zechariah in their old age. He prepared the way for Jesus and said, “He must increase, but I must decrease.”', 'The date falls six months before Christmas Eve because Luke says Elizabeth was six months pregnant when Gabriel visited Mary.'],
    keep: ['Light a bonfire, as people have done for centuries.', 'Do one thing today that points to someone else.'],
    read: ['Luke 1:57-80', 'John 3:27-30'],
    prayer: 'Lord, let me be a voice and not the message. May you increase, and may I be glad to step aside. Amen.',
  },
  {
    slug: 'peter-and-paul', name: 'St Peter and St Paul', date: F(6, 29), when: 'June 29', kind: 'saint', colour: 'red', symbol: 'key',
    short: 'The fisherman and the persecutor who became apostles.',
    about: ['Peter denied Jesus and was forgiven. Paul hunted Christians and was stopped on the road. Tradition says both died for their faith in Rome under Nero.'],
    keep: ['Pray for church leaders.', 'Remember that failure is not the end of a calling.'],
    read: ['Matthew 16:13-19', 'Acts 9:1-19', '2 Timothy 4:6-8'],
    prayer: 'God of second chances, you built your church with Peter and Paul. Take what I regret and make something useful of me. Amen.',
  },
  {
    slug: 'transfiguration', name: 'Transfiguration', date: F(8, 6), when: 'August 6', kind: 'feast', colour: 'white', symbol: 'mountain',
    short: 'On a mountain, his face shines like the sun.',
    about: ['Peter, James and John saw Jesus shining with glory, talking with Moses and Elijah. Then they walked back down with him toward Jerusalem and the cross.', 'Many Protestant churches remember this on the last Sunday before Lent.'],
    keep: ['Climb a hill and pray at the top.'],
    read: ['Matthew 17:1-9', '2 Peter 1:16-19'],
    prayer: 'Lord, it is good to be here with you. Let me carry the light of this moment back down to ordinary days. Amen.',
  },
  {
    slug: 'assumption', name: 'Assumption of Mary', date: F(8, 15), when: 'August 15', kind: 'feast', colour: 'white', symbol: 'star',
    short: 'Catholics and Orthodox honor Mary at the end of her life.',
    about: ['Catholics believe Mary was taken body and soul into heaven. Orthodox Christians keep the day as the Dormition, her “falling asleep”. The Bible does not describe her death, and most Protestants keep the day simply as St Mary’s, or not at all.'],
    keep: ['Pray the Magnificat.', 'Catholics attend Mass.'],
    read: ['Luke 1:39-56'], who: 'Catholic, Orthodox',
    prayer: 'God of the lowly, you lifted up Mary, who trusted you. Lift up everyone who is overlooked, and bring us home to you. Amen.',
  },
  {
    slug: 'holy-cross', name: 'Holy Cross Day', date: F(9, 14), when: 'September 14', kind: 'feast', colour: 'red', symbol: 'cross',
    short: 'An instrument of shame became a sign of hope.',
    about: ['The feast goes back to the dedication of the Church of the Holy Sepulchre in Jerusalem in 335. It looks at the cross in the light of Easter.'],
    keep: ['Make or hang a simple cross at home.', 'Make the sign of the cross slowly, if that is your custom.'],
    read: ['John 3:13-17', 'Galatians 6:14', 'Philippians 2:5-11'],
    prayer: 'Lord Jesus, by your cross you have set us free. Let me never be ashamed of it, or use it to harm anyone. Amen.',
  },
  {
    slug: 'michaelmas', name: 'Michaelmas', date: F(9, 29), when: 'September 29', kind: 'saint', colour: 'white', symbol: 'sword',
    short: 'St Michael and all angels.',
    about: ['Scripture names Michael as a leader of the angels who fights against evil. The church gives thanks today for angels, the servants and messengers of God.'],
    keep: ['Pray for police, firefighters and all who protect others.'],
    read: ['Revelation 12:7-12', 'Psalm 91', 'Hebrews 1:14'],
    prayer: 'Lord of hosts, send your angels to guard us on all our ways, and give us strength to stand against evil. Amen.',
  },
  {
    slug: 'st-francis', name: 'St Francis of Assisi', date: F(10, 4), when: 'October 4', kind: 'saint', colour: 'white', symbol: 'dove',
    short: 'He gave away everything and called the sun his brother.',
    about: ['Francis was a cloth merchant’s son who chose poverty and preached joy. He wrote the Canticle of the Sun near the end of his life, when he was ill and nearly blind.', 'Many churches bless animals on or near this day.'],
    keep: ['Take your pet to a blessing of the animals.', 'Give away something you like.'],
    read: ['Psalm 148', 'Matthew 6:25-34'],
    prayer: 'Most high, good Lord, thank you for sun and moon, wind and water, and every creature. Make me poor in spirit and rich in joy. Amen.',
  },
  {
    slug: 'world-communion-sunday', name: 'World Communion Sunday', date: (y) => nth(y, 10, 0, 1), when: 'The first Sunday of October', kind: 'special', colour: 'white', symbol: 'bread',
    short: 'Churches around the world come to one table.',
    about: ['The day began at Shadyside Presbyterian Church in Pittsburgh in 1933 and is now kept by many Protestant churches.'],
    keep: ['Use breads from several countries at communion.'],
    read: ['1 Corinthians 10:16-17', 'Luke 13:29'], who: 'Many Protestant churches',
    prayer: 'Lord Jesus, you gather guests from east and west. Heal the divisions of your church and make us one. Amen.',
  },
  {
    slug: 'canadian-thanksgiving', name: 'Canadian Thanksgiving', date: (y) => nth(y, 10, 1, 2), when: 'The second Monday of October', kind: 'special', colour: 'green', symbol: 'grain',
    short: 'Harvest thanks, north of the border.',
    about: ['Canada’s Parliament fixed the date in 1957 as a day of “general thanksgiving to Almighty God for the bountiful harvest”.'],
    keep: ['Share a meal and name what you are thankful for.'],
    read: ['Psalm 65:9-13', 'Deuteronomy 26:1-11'], who: 'Canada',
    prayer: 'Creator God, you crown the year with goodness. Thank you for the harvest and for the hands that brought it in. Amen.',
  },
  {
    slug: 'reformation-day', name: 'Reformation Day', date: F(10, 31), when: 'October 31', kind: 'special', colour: 'red', symbol: 'book',
    short: 'In 1517 a monk’s questions changed the church.',
    about: ['Martin Luther sent out his Ninety-Five Theses on October 31, 1517, objecting to the sale of indulgences. The movement that followed put the Bible into everyday languages.', 'It is also Halloween, the eve of All Hallows. Christians differ on how to keep that night.'],
    keep: ['Read Romans 3, which shaped Luther.', 'Pray for unity between Protestants and Catholics.'],
    read: ['Romans 3:21-28', 'Psalm 46', 'John 8:31-36'], who: 'Lutheran, Reformed and other Protestants',
    prayer: 'God our refuge, keep your church always listening to your word. Correct us where we are wrong, and make us one. Amen.',
  },
  {
    slug: 'all-saints', name: 'All Saints’ Day', date: F(11, 1), when: 'November 1', kind: 'feast', major: true, colour: 'white', symbol: 'crown',
    short: 'A great cloud of witnesses, famous and forgotten.',
    about: ['The church gives thanks for all God’s people who have gone before us, including those no one has heard of. In the New Testament “saints” simply means all who belong to Christ.'],
    keep: ['Read the names of those you loved who have died in the faith.', 'Light a candle for each one.'],
    read: ['Hebrews 12:1-3', 'Matthew 5:1-12', 'Revelation 7:9-17'],
    prayer: 'God of all generations, thank you for the people who showed me what faith looks like. Help me run my part of the race. Amen.',
  },
  {
    slug: 'all-souls', name: 'All Souls’ Day', date: F(11, 2), when: 'November 2', kind: 'saint', colour: 'black', symbol: 'candle',
    short: 'Remembering everyone we have lost.',
    about: ['Catholics pray today for all who have died. Other Christians use the day to remember and give thanks. In Mexico and many Latino communities it is the heart of Día de los Muertos.'],
    keep: ['Visit a grave.', 'Tell a story about someone you miss.'],
    read: ['John 11:21-27', '1 Thessalonians 4:13-18', 'Psalm 23'], who: 'Catholic, some Anglicans and others',
    prayer: 'Lord, you wept at the grave of your friend. Hold those we have lost, and hold us while we miss them. Amen.',
  },
  {
    slug: 'christ-the-king', name: 'Christ the King', date: (y) => advent(y) - 7, when: 'The last Sunday before Advent', kind: 'feast', colour: 'white', symbol: 'crown',
    short: 'The church year ends with a king on a cross.',
    about: ['Pope Pius XI began this feast in 1925, when nationalism was rising in Europe. It is now kept by many churches. Jesus rules by serving, and his throne was a cross.'],
    keep: ['Look back over the church year that is ending.', 'Ask what else competes to rule you.'],
    read: ['Colossians 1:11-20', 'Luke 23:35-43', 'Matthew 25:31-40'],
    prayer: 'Christ our King, you came to serve and not to be served. Rule my time, my money and my temper. Your kingdom come. Amen.',
  },
  {
    slug: 'thanksgiving', name: 'Thanksgiving Day', date: (y) => nth(y, 11, 4, 4), when: 'The fourth Thursday of November', kind: 'special', major: true, colour: 'green', symbol: 'grain',
    short: 'A national day to say thank you.',
    about: ['Abraham Lincoln proclaimed a national day of thanksgiving in 1863, in the middle of the Civil War. Congress fixed the present date in 1941.', 'For many Native Americans it is also a day of mourning, which is worth knowing and praying about.'],
    keep: ['Go round the table and name one thing each.', 'Pray a proper grace before the meal.', 'Invite someone, or serve a meal.'],
    read: ['Psalm 100', 'Luke 17:11-19', '1 Thessalonians 5:16-18'], who: 'United States',
    prayer: 'Giver of every good gift, thank you for this table and everyone around it. Remember those who have too little, and show us how to share. Amen.',
  },
];

export const DAY_BY_SLUG = new Map(DAYS.map((d) => [d.slug, d]));

export type Dated = { day: HolyDay; n: Day };
/** Every holy day from one date to another, in order. */
export function daysBetween(a: Day, b: Day): Dated[] {
  const out: Dated[] = [];
  for (let y = ymd(a).y; y <= ymd(b).y; y++)
    for (const day of DAYS) {
      const n = day.date(y);
      if (n >= a && n <= b) out.push({ day, n });
    }
  return out.sort((x, z) => x.n - z.n || Number(!!z.day.major) - Number(!!x.day.major));
}
export function nextDate(d: HolyDay, from: Day): Day {
  const y = ymd(from).y;
  return [d.date(y), d.date(y + 1)].find((n) => n >= from)!;
}
