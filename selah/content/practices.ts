import type { SymbolId } from '@/components/Symbol';

export type Practice = {
  slug: string;
  name: string;
  group: 'Every day' | 'In church' | 'By season';
  symbol: SymbolId;
  time: string;
  who: string;
  short: string;
  why: string;
  need: string[];
  steps: { t: string; d: string }[];
  read: string[];
  note?: string;
};

export const PRACTICES: Practice[] = [
  {
    slug: 'how-to-pray', name: 'How to pray', group: 'Every day', symbol: 'hands', time: '5 to 10 minutes', who: 'All Christians',
    short: 'A simple pattern for anyone starting out.',
    why: 'Prayer is talking with God and listening. When the disciples asked Jesus how to pray, he gave them short, direct words. You do not need special language.',
    need: ['A quiet place', 'Nothing else'],
    steps: [
      { t: 'Settle', d: 'Sit, kneel or stand. Take three slow breaths and remember that God is already here.' },
      { t: 'Praise', d: 'Say one true thing about God: “You are faithful.” “You made the morning.”' },
      { t: 'Confess', d: 'Name what went wrong, plainly. Ask for forgiveness, and accept it.' },
      { t: 'Thank', d: 'Thank God for three things from the last day. Small ones count.' },
      { t: 'Ask', d: 'Pray for other people first, then for yourself.' },
      { t: 'Listen', d: 'Stay quiet for a minute. If your mind wanders, repeat a short verse.' },
      { t: 'Close', d: 'Finish with the Lord’s Prayer or simply “Amen”, which means “let it be so”.' },
    ],
    read: ['Matthew 6:5-15', 'Philippians 4:6-7'],
  },
  {
    slug: 'lectio-divina', name: 'Lectio divina', group: 'Every day', symbol: 'book', time: '15 to 20 minutes', who: 'Began with monks, now used by many traditions',
    short: 'Slow, prayerful reading of a few verses.',
    why: 'The Latin name means “divine reading”. Rather than getting through a chapter, you let a few lines work on you.',
    need: ['A Bible', 'A short passage of 5 to 10 verses'],
    steps: [
      { t: 'Read', d: 'Read the passage aloud, slowly. Notice a word or phrase that stands out.' },
      { t: 'Reflect', d: 'Read it again. Ask why that phrase caught you today.' },
      { t: 'Respond', d: 'Read it a third time, then talk to God about what you noticed.' },
      { t: 'Rest', d: 'Put the Bible down and sit quietly for a few minutes. There is nothing to achieve.' },
      { t: 'Carry it', d: 'Take the phrase with you and repeat it during the day.' },
    ],
    read: ['Psalm 1', 'Mark 4:35-41', 'John 15:1-8'],
  },
  {
    slug: 'daily-examen', name: 'The daily examen', group: 'Every day', symbol: 'moon', time: '10 minutes, in the evening', who: 'From Ignatius of Loyola, used widely',
    short: 'Look back over your day with God.',
    why: 'Ignatius asked his companions to do this every day, even if they had no time for other prayer. It trains you to notice where God was at work.',
    need: ['A quiet spot', 'A notebook, if you like'],
    steps: [
      { t: 'Ask for light', d: 'Ask the Holy Spirit to help you see the day honestly.' },
      { t: 'Give thanks', d: 'Go back through the day and thank God for what was good.' },
      { t: 'Notice your feelings', d: 'When did you feel close to God or most alive? When did you feel drained or far away?' },
      { t: 'Face what went wrong', d: 'Pick one moment. Ask forgiveness, or ask for help to put it right.' },
      { t: 'Look to tomorrow', d: 'Ask for what you need for one thing you will face.' },
    ],
    read: ['Psalm 139:1-12', 'Psalm 139:23-24'],
  },
  {
    slug: 'family-worship', name: 'Family worship', group: 'Every day', symbol: 'house', time: '10 minutes', who: 'All Christians',
    short: 'A small habit around the table or at bedtime.',
    why: 'Deuteronomy tells parents to talk about God’s words at home, on the road, at bedtime and in the morning. Short and regular beats long and rare.',
    need: ['A Bible or a Bible story', 'Whoever is at home'],
    steps: [
      { t: 'Gather', d: 'Light a candle or use the same opening words each time.' },
      { t: 'Read', d: 'Read a short story or a few verses. Let children take turns.' },
      { t: 'Talk', d: 'Ask one question: “What did you like?” or “What does this tell us about God?”' },
      { t: 'Sing', d: 'One verse of a song everyone knows. Skip it if singing is not your thing.' },
      { t: 'Pray', d: 'Each person says one thank-you and one please.' },
      { t: 'Bless', d: 'Put a hand on each child’s head: “The Lord bless you and keep you.”' },
    ],
    read: ['Deuteronomy 6:4-9', 'Psalm 78:4-7'],
  },
  {
    slug: 'sabbath', name: 'Keeping a day of rest', group: 'Every day', symbol: 'sunset', time: 'One day a week', who: 'Most keep Sunday; some keep Saturday',
    short: 'Stop working. Worship, rest, enjoy.',
    why: 'God rested on the seventh day and gave Israel the Sabbath as a gift. Most Christians gather on Sunday, the day Jesus rose. Seventh-day Adventists and others keep Saturday.',
    need: ['A plan made the day before'],
    steps: [
      { t: 'Prepare', d: 'Finish chores and shopping the day before. Decide which screens will be off.' },
      { t: 'Begin well', d: 'Start with a meal and a prayer the evening before, or with worship in the morning.' },
      { t: 'Worship', d: 'Gather with a church.' },
      { t: 'Rest', d: 'Do what restores you: a nap, a walk, a long lunch, time with friends.' },
      { t: 'Do good', d: 'Jesus healed on the Sabbath. Visit someone or help someone.' },
      { t: 'End with thanks', d: 'Close the day by thanking God, and go back to work rested.' },
    ],
    read: ['Exodus 20:8-11', 'Mark 2:23-28'],
  },
  {
    slug: 'fasting', name: 'Fasting', group: 'Every day', symbol: 'bread', time: 'A meal, or part of a day', who: 'All traditions, in different ways',
    short: 'Going without for a while, to pray.',
    why: 'Jesus fasted, and said “when you fast”, not “if”. Fasting turns hunger into prayer and frees up something to give away.',
    need: ['A reason to pray', 'Water'],
    steps: [
      { t: 'Check it is wise', d: 'Do not fast from food if you are pregnant, unwell, diabetic, very young or elderly, taking medicine with meals, or have ever struggled with eating. Choose something else, such as social media or shopping.' },
      { t: 'Choose', d: 'Start small: one meal, or one habit for a day.' },
      { t: 'Name your prayer', d: 'Decide who or what you are praying for.' },
      { t: 'Turn it into prayer', d: 'Use the time you would have spent eating or scrolling to pray and read.' },
      { t: 'Keep it private', d: 'Jesus said not to make a show of it.' },
      { t: 'Finish and give', d: 'Break the fast gently and give what you saved to someone in need.' },
    ],
    read: ['Matthew 6:16-18', 'Isaiah 58:6-9'],
    note: 'If food is a hard subject for you, skip this kind of fast completely. Prayer counts just as much without it.',
  },
  {
    slug: 'sign-of-the-cross', name: 'The sign of the cross', group: 'Every day', symbol: 'cross', time: 'A few seconds', who: 'Catholic, Orthodox, many Anglicans and Lutherans',
    short: 'A prayer made with your hand.',
    why: 'Christians were tracing a small cross on the forehead by around the year 200. It is a way of saying whose you are.',
    need: ['Nothing'],
    steps: [
      { t: 'Hold your hand', d: 'Western Christians often use an open right hand. Orthodox Christians join the thumb and first two fingers.' },
      { t: 'Forehead', d: '“In the name of the Father,”' },
      { t: 'Chest', d: '“and of the Son,”' },
      { t: 'Shoulders', d: '“and of the Holy Spirit.” Western Christians go left to right. Orthodox Christians go right to left.' },
      { t: 'Finish', d: '“Amen.”' },
    ],
    read: ['Galatians 6:14', 'Matthew 28:19'],
  },
  {
    slug: 'rosary', name: 'Praying the Rosary', group: 'Every day', symbol: 'beads', time: '20 minutes', who: 'Catholic, some Anglicans and Lutherans',
    short: 'Scripture scenes and repeated prayer, counted on beads.',
    why: 'The beads keep your hands busy while your mind stays on events in the life of Jesus, called mysteries.',
    need: ['Rosary beads, or your fingers', 'The Our Father, Hail Mary and Glory Be (see Prayers)'],
    steps: [
      { t: 'Begin', d: 'Make the sign of the cross and say the Apostles’ Creed.' },
      { t: 'First beads', d: 'Pray one Our Father, three Hail Marys for faith, hope and love, and one Glory Be.' },
      { t: 'Name the mystery', d: 'Announce the first mystery and picture the scene.' },
      { t: 'Pray a decade', d: 'Pray one Our Father, ten Hail Marys and one Glory Be.' },
      { t: 'Repeat', d: 'Do the same for the other four mysteries.' },
      { t: 'Close', d: 'Finish with the Hail Holy Queen and the sign of the cross.' },
      { t: 'Which mysteries?', d: 'Joyful on Monday and Saturday, Sorrowful on Tuesday and Friday, Glorious on Wednesday and Sunday, Luminous on Thursday.' },
    ],
    read: ['Luke 1:28', 'Luke 1:42'],
  },
  {
    slug: 'communion', name: 'The Lord’s Supper', group: 'In church', symbol: 'cup', time: 'Part of a church service', who: 'Nearly all Christians',
    short: 'Bread and wine, in memory of Jesus.',
    why: 'Jesus told his friends to do this in remembrance of him. Catholics and Orthodox believe the bread and wine become his body and blood. Lutherans say he is truly present with them. Many other Protestants see a spiritual presence or a memorial.',
    need: ['A church gathering', 'To know what this church asks of guests'],
    steps: [
      { t: 'Check who is invited', d: 'Some churches welcome all believers. Catholic and Orthodox churches ask that only their own members in good standing receive. You can usually come forward for a blessing.' },
      { t: 'Examine yourself', d: 'Paul asks us to look at our hearts first. Make peace with anyone you can.' },
      { t: 'Listen', d: 'Hear the words Jesus spoke on the night before he died.' },
      { t: 'Receive', d: 'Take the bread and the cup as others do: at the rail, in a line or in your seat. Many say “Amen”.' },
      { t: 'Give thanks', d: 'Return to your place and pray quietly. Eucharist is the Greek word for thanksgiving.' },
    ],
    read: ['1 Corinthians 11:23-29', 'Luke 22:14-20'],
  },
  {
    slug: 'baptism', name: 'Baptism', group: 'In church', symbol: 'drop', time: 'Once in a lifetime', who: 'Nearly all Christians',
    short: 'Water, promises and a new beginning.',
    why: 'Baptism is a sign of dying and rising with Christ. Catholic, Orthodox, Lutheran, Anglican, Methodist and Presbyterian churches baptize infants as well as adults. Baptists and Pentecostals baptize people who can speak for themselves, usually by immersion.',
    need: ['A conversation with a pastor or priest', 'Godparents or sponsors in some churches', 'A change of clothes for immersion'],
    steps: [
      { t: 'Ask', d: 'Speak to your church. Most offer classes or a meeting first.' },
      { t: 'Turn and trust', d: 'You, or the parents of a child, turn away from evil and declare faith in Christ.' },
      { t: 'Water', d: 'Water is poured, or you are lowered under it: “I baptize you in the name of the Father, and of the Son, and of the Holy Spirit.”' },
      { t: 'Signs', d: 'Some churches anoint with oil, give a candle or dress the person in white.' },
      { t: 'Welcome', d: 'The congregation promises its support.' },
      { t: 'Keep it alive', d: 'Mark the date and celebrate it every year.' },
    ],
    read: ['Matthew 28:18-20', 'Romans 6:3-11', 'Acts 8:35-39'],
  },
  {
    slug: 'confession', name: 'Confession', group: 'In church', symbol: 'key', time: '10 to 15 minutes', who: 'To a priest: Catholic, Orthodox, some Anglicans and Lutherans. To God directly: all',
    short: 'Say it plainly. Hear that you are forgiven.',
    why: 'Naming what we have done is the first step to being free of it. James tells Christians to confess to one another and pray for each other.',
    need: ['Honesty', 'A few minutes to think beforehand'],
    steps: [
      { t: 'Look back', d: 'Use the Ten Commandments or the two great commandments to review your life.' },
      { t: 'Be sorry', d: 'Tell God you want to change.' },
      { t: 'Confess', d: 'In a Catholic church you might begin: “Bless me, Father, for I have sinned. It has been … since my last confession.” In private prayer, simply tell God.' },
      { t: 'Listen', d: 'A priest may give advice and a penance, then speaks the words of forgiveness.' },
      { t: 'Make it right', d: 'Apologize, pay back or repair what you can.' },
      { t: 'Let it go', d: 'Do not keep punishing yourself for what God has forgiven.' },
    ],
    read: ['1 John 1:8-9', 'Psalm 32:1-5', 'James 5:16'],
    note: 'If you have been harmed by someone, that is not a sin for you to confess. Tell a person you trust, and contact the police if you are in danger.',
  },
  {
    slug: 'anointing', name: 'Prayer and anointing for the sick', group: 'In church', symbol: 'heart', time: '10 minutes', who: 'Most traditions, in different forms',
    short: 'Oil, hands and prayer for healing.',
    why: 'James tells anyone who is sick to call the elders of the church to pray and anoint them with oil. For Catholics this is a sacrament given by a priest.',
    need: ['A pastor, priest or elders', 'A little olive oil'],
    steps: [
      { t: 'Ask', d: 'Call your church. Most clergy will gladly come to a home or hospital.' },
      { t: 'Read', d: 'Someone reads a short passage.' },
      { t: 'Lay on hands', d: 'With permission, people place a hand on the person’s head or shoulder.' },
      { t: 'Anoint', d: 'A small cross of oil is made on the forehead, and often on the hands.' },
      { t: 'Pray', d: 'Pray for healing, strength and peace in simple words.' },
      { t: 'Stay in touch', d: 'Bring food, offer rides and keep visiting. Medical care and prayer belong together.' },
    ],
    read: ['James 5:13-16', 'Mark 6:12-13'],
  },
  {
    slug: 'foot-washing', name: 'Foot washing', group: 'By season', symbol: 'water', time: '15 minutes', who: 'Many churches on Maundy Thursday',
    short: 'The night Jesus did a servant’s job.',
    why: 'Before the Last Supper Jesus washed his disciples’ feet and told them to do the same for each other. Some churches do this every time they share communion.',
    need: ['A bowl and a jug of warm water', 'Towels', 'Chairs'],
    steps: [
      { t: 'Read', d: 'Read John 13:1-17 aloud.' },
      { t: 'Invite', d: 'Nobody should be pressed to take part. Washing hands is a kind alternative.' },
      { t: 'Wash', d: 'Kneel, pour warm water over each foot and dry it gently.' },
      { t: 'Swap', d: 'Let the other person wash yours. Being served can be harder than serving.' },
      { t: 'Pray', d: 'Thank God for each other.' },
    ],
    read: ['John 13:1-17'],
  },
  {
    slug: 'advent-wreath', name: 'The Advent wreath', group: 'By season', symbol: 'wreath', time: '5 minutes a day in Advent', who: 'All who like it',
    short: 'Four candles, then a fifth.',
    why: 'The custom grew among German Lutherans and spread around the world. The light grows as Christmas comes nearer.',
    need: ['An evergreen ring', 'Three violet candles and one rose, or four of any color', 'One white candle for the center'],
    steps: [
      { t: 'Week one: hope', d: 'Light one candle and read Isaiah 9:2.' },
      { t: 'Week two: peace', d: 'Light two candles and read Isaiah 40:1-5.' },
      { t: 'Week three: joy', d: 'Light the rose candle too and read Luke 1:46-55.' },
      { t: 'Week four: love', d: 'Light all four and read Luke 1:26-38.' },
      { t: 'Christmas', d: 'Light the white candle in the center and read Luke 2:1-14.' },
      { t: 'Stay safe', d: 'Keep the wreath fresh and never leave it burning alone.' },
    ],
    read: ['Isaiah 9:2', 'John 1:4-9'],
  },
  {
    slug: 'chalking-the-door', name: 'Chalking the door', group: 'By season', symbol: 'house', time: '5 minutes at Epiphany', who: 'Catholic, Anglican, Lutheran and others',
    short: 'A new-year blessing for your home.',
    why: 'Families mark the front door at Epiphany to ask God’s blessing on everyone who goes in and out. The letters C, M and B stand for Christus mansionem benedicat, “may Christ bless this house”, and for the traditional names of the wise men.',
    need: ['Chalk', 'A doorway'],
    steps: [
      { t: 'Gather', d: 'Meet outside the front door on January 6.' },
      { t: 'Read', d: 'Read Matthew 2:1-12.' },
      { t: 'Write', d: 'Write the year split in two with the letters between, like this for 2027: 20 + C + M + B + 27.' },
      { t: 'Pray', d: '“Lord, bless this house and all who live here. May everyone who comes to this door find welcome. Amen.”' },
      { t: 'Go in', d: 'Step inside together and share something sweet.' },
    ],
    read: ['Matthew 2:1-12', 'Joshua 24:15'],
  },
  {
    slug: 'keeping-lent', name: 'Keeping Lent', group: 'By season', symbol: 'thorns', time: 'Forty days', who: 'Most traditions',
    short: 'Give up, take on, give away.',
    why: 'Lent makes room. Its three old habits come straight from the Sermon on the Mount: prayer, fasting and giving.',
    need: ['A simple plan', 'Someone to keep you company'],
    steps: [
      { t: 'Give something up', d: 'Choose a habit that has a hold on you. Sundays are feast days, so many people rest from their fast then.' },
      { t: 'Take something on', d: 'Read a Gospel, pray at a set time or go to a midweek service.' },
      { t: 'Give something away', d: 'Money, time or things. Set an amount at the start.' },
      { t: 'Write it down', d: 'Keep your plan to one line that you can see each morning.' },
      { t: 'When you slip', d: 'Start again the same day. Lent is about grace, not a perfect score.' },
      { t: 'Finish together', d: 'Plan how you will celebrate Easter.' },
    ],
    read: ['Matthew 6:1-21', 'Joel 2:12-13'],
  },
  {
    slug: 'stations-of-the-cross', name: 'Stations of the Cross', group: 'By season', symbol: 'path', time: '30 to 45 minutes', who: 'Catholic, Anglican, Lutheran, Methodist and others',
    short: 'Walk with Jesus from the judgment hall to the tomb.',
    why: 'Pilgrims in Jerusalem walked the road Jesus took. People who could not travel made stations at home. Some of the fourteen scenes come from tradition rather than the Bible.',
    need: ['A church with stations, or fourteen cards or stones'],
    steps: [
      { t: 'Begin', d: 'Say: “We adore you, O Christ, and we bless you, because by your holy cross you have redeemed the world.” Many repeat this at each stop.' },
      { t: 'Stations 1 to 4', d: 'Jesus is condemned. He takes up the cross. He falls the first time. He meets his mother.' },
      { t: 'Stations 5 to 7', d: 'Simon of Cyrene helps carry the cross. Veronica wipes his face. He falls again.' },
      { t: 'Stations 8 to 10', d: 'He speaks to the women of Jerusalem. He falls a third time. He is stripped of his clothes.' },
      { t: 'Stations 11 to 14', d: 'He is nailed to the cross. He dies. He is taken down. He is laid in the tomb.' },
      { t: 'At each one', d: 'Stop, read or remember the scene, stay quiet, and pray for someone who suffers in a similar way.' },
    ],
    read: ['Luke 23:26-49', 'John 19:16-42'],
  },
  {
    slug: 'home-blessing', name: 'Blessing a home', group: 'By season', symbol: 'house', time: '20 minutes', who: 'All Christians',
    short: 'Pray through each room when you move in.',
    why: 'A home blessing thanks God for shelter and asks that the place be used for good. A pastor can lead it, but anyone can.',
    need: ['A candle', 'Bread and salt, if you like the old custom'],
    steps: [
      { t: 'At the door', d: '“Peace be to this house, and to all who enter it.”' },
      { t: 'Kitchen', d: 'Give thanks for food, and ask that there will always be enough to share.' },
      { t: 'Living room', d: 'Pray for laughter, honest talk and guests.' },
      { t: 'Bedrooms', d: 'Pray for rest, and for each person by name.' },
      { t: 'Finish at the table', d: 'Read Psalm 127:1 and say the Lord’s Prayer. Then eat together.' },
    ],
    read: ['Psalm 127:1', 'Joshua 24:15', 'Luke 10:5'],
  },
];
export const PRACTICE_BY_SLUG = new Map(PRACTICES.map((p) => [p.slug, p]));

export type Occasion = { slug: string; name: string; symbol: SymbolId; short: string; intro: string; ideas: string[]; read: string[]; prayer: string; note?: string };
export const OCCASIONS: Occasion[] = [
  { slug: 'new-baby', name: 'A new baby', symbol: 'star', short: 'Thank God for a new life.', intro: 'Hannah prayed for a child and then gave thanks for him. A birth is a good time to do both, in whatever words you can manage on little sleep.', ideas: ['Say the child’s full name and bless them aloud.', 'Ask your church about baptism or a dedication service.', 'Start a letter to give them when they are grown.', 'If you are a friend, bring dinner and do the dishes.'], read: ['1 Samuel 1:27-28', 'Psalm 139:13-16', 'Mark 10:13-16'], prayer: 'Creator God, thank you for this child, known and loved by you before we ever met. Give us patience, joy and sleep. Keep this little one safe, and help us to be a home full of love. Amen.' },
  { slug: 'birthday', name: 'A birthday', symbol: 'spark', short: 'Another year of grace.', intro: 'A birthday is a natural time to look back with thanks and forward with trust.', ideas: ['Read the psalm that matches the age: Psalm 30 for a 30th birthday.', 'Tell the person one way they have shown you God’s kindness.', 'Give a gift in their name to someone in need.'], read: ['Psalm 90:12', 'Psalm 118:24', 'Numbers 6:24-26'], prayer: 'Lord, thank you for this life and for every year of it. Bless the year ahead with health, good friends and work worth doing. Teach us to count our days and to use them well. Amen.' },
  { slug: 'confirmation', name: 'First Communion and Confirmation', symbol: 'flame', short: 'Taking faith as your own.', intro: 'Different churches mark this step at different ages. The heart of it is the same: a young person, or an adult, says “yes” for themselves.', ideas: ['Write the person a note about your own faith.', 'Give a Bible with a verse marked.', 'Pray with them the night before.'], read: ['1 Timothy 4:12', '2 Timothy 1:6-7', 'Jeremiah 29:11-13'], prayer: 'Holy Spirit, strengthen this servant of yours. Make their faith honest and brave. When questions come, stay close, and surround them with people who will walk beside them. Amen.' },
  { slug: 'wedding', name: 'A wedding', symbol: 'rings', short: 'Two people, one promise.', intro: 'Jesus’ first sign in John’s Gospel was at a wedding. Christian marriage is a promise made before God and in front of friends.', ideas: ['Choose one reading you both love, and ask a friend to read it.', 'Pray together the night before.', 'Ask guests to pray for you once a month in your first year.'], read: ['1 Corinthians 13:4-8', 'Colossians 3:12-15', 'Ruth 1:16-17', 'John 2:1-11'], prayer: 'God of love, bless these two as they make their promises. Make their home a place of kindness and laughter. In good days keep them thankful, and in hard days keep them close to each other and to you. Amen.' },
  { slug: 'anniversary', name: 'A wedding anniversary', symbol: 'heart', short: 'Remember the promise.', intro: 'Go back to the promises you made and the ways they have been kept, however imperfectly.', ideas: ['Read your vows to each other again.', 'Each name one thing to forgive and one thing to celebrate.', 'Look up the readings from your wedding.'], read: ['Song of Solomon 8:6-7', 'Ephesians 4:2-3'], prayer: 'Faithful God, thank you for the years you have given us together. Forgive what we got wrong. Renew our love, and make us as kind at home as we are to guests. Amen.' },
  { slug: 'new-home', name: 'A new home', symbol: 'house', short: 'Bless the house and everyone in it.', intro: 'Moving is tiring and exciting at once. Stop among the boxes and give the place to God.', ideas: ['Walk through every room and pray. See “Blessing a home” in Practices.', 'Meet the neighbors in the first week.', 'Find a church and visit it.'], read: ['Psalm 127:1', 'Joshua 24:15'], prayer: 'Lord, bless this house. Let there be peace at the door, enough on the table and welcome for whoever knocks. Live here with us. Amen.' },
  { slug: 'new-job', name: 'A new job or the first day of school', symbol: 'steps', short: 'Start well, and not alone.', intro: 'Work and study can be ways of loving God and serving people, whatever the job title.', ideas: ['Pray for the people you will meet, even before you know their names.', 'Pick one verse to keep in your bag or on your phone.', 'Arrive early and sit quietly for a minute.'], read: ['Colossians 3:23-24', 'Joshua 1:9', 'Proverbs 16:3'], prayer: 'God, go with me into this new place. Give me a clear mind, honest hands and a kind word for others. When I feel out of my depth, remind me that you are there. Amen.' },
  { slug: 'exam', name: 'An exam or an interview', symbol: 'pen', short: 'Calm for a big day.', intro: 'God cares about ordinary nerves. Prepare as well as you can, then put the result in better hands than your own.', ideas: ['Stop studying an hour before bed.', 'Breathe in for four counts and out for six, praying a short verse.', 'Remember that your worth is not the result.'], read: ['Isaiah 41:10', 'Philippians 4:6-7', 'James 1:5'], prayer: 'Lord, settle my mind and bring back what I have learned. Help me do honest work and leave the outcome with you. Whatever happens today, I am yours. Amen.' },
  { slug: 'journey', name: 'A journey', symbol: 'path', short: 'Going out and coming home.', intro: 'Pilgrims walking up to Jerusalem sang Psalm 121. It still suits an airport or a long drive.', ideas: ['Read Psalm 121 aloud before you leave.', 'Pray for the people you will meet.', 'Send a message home when you arrive.'], read: ['Psalm 121', 'Exodus 33:14'], prayer: 'Lord, watch over our going out and our coming in. Guide the drivers and pilots, keep us alert and patient, and bring us safely home. Amen.' },
  { slug: 'sickness', name: 'Sickness', symbol: 'drop', short: 'Prayer for body and mind.', intro: 'The Psalms are full of people who are ill and tired and say so. You can be honest with God.', ideas: ['Ask your church to pray, and ask for practical help too.', 'If you are visiting, keep it short and sit down.', 'Follow your doctor’s advice. Prayer and medicine belong together.'], read: ['Psalm 41:3', 'James 5:13-16', 'Mark 5:25-34'], prayer: 'Jesus, you touched people others avoided. Be near to me in this illness. Ease the pain, guide the doctors and nurses, and give me rest tonight. If healing is slow, give me strength for today. Amen.' },
  { slug: 'grief', name: 'Death and grief', symbol: 'candle', short: 'When someone you love has died.', intro: 'Jesus wept at the tomb of his friend, even though he knew what he was about to do. Christians grieve with hope, but they do grieve.', ideas: ['Let people help with food, calls and rides.', 'Speak to a pastor about the service, readings and hymns.', 'Say the person’s name. Tell stories.', 'Mark the first year’s hard dates and do not spend them alone.'], read: ['Psalm 23', 'John 11:21-36', 'John 14:1-3', 'Romans 8:38-39', 'Revelation 21:3-4'], prayer: 'God of all comfort, someone I love has died, and the world is the wrong shape without them. Hold them, and hold me. Let me weep without shame, and in time bring me back to thankfulness. Amen.', note: 'If grief becomes too heavy to carry, or you have thoughts of ending your life, please reach out now. In the US you can call or text 988 at any hour.' },
  { slug: 'anxiety', name: 'Worry and fear', symbol: 'anchor', short: 'For nights when your mind will not stop.', intro: 'Elijah once lay down under a tree and asked to die. God gave him sleep, food and a quiet voice. Care for your body is part of how God helps.', ideas: ['Say one verse slowly, ten times.', 'Write each worry down, then pray over the list.', 'Tell someone you trust. A doctor or counselor can help too.'], read: ['1 Peter 5:7', 'Psalm 94:19', 'Matthew 6:25-34', '1 Kings 19:4-8'], prayer: 'Lord, my thoughts are racing and I cannot fix everything tonight. You are awake, so I can sleep. Quiet me like a child in its mother’s arms. Amen.', note: 'If you are in danger or thinking about harming yourself, call or text 988 in the US, or call your local emergency number.' },
  { slug: 'forgiveness', name: 'When forgiving is hard', symbol: 'dove', short: 'A slow road, taken with God.', intro: 'Forgiving is giving up revenge. It does not mean the harm was small, and it does not mean you must trust the person again or go back to them.', ideas: ['Tell God exactly what happened and how it felt.', 'Pray for the willingness to forgive, if that is all you can do.', 'Get wise help before you meet the person.'], read: ['Colossians 3:13', 'Genesis 50:15-21', 'Luke 23:34'], prayer: 'Father, you know what was done and what it cost. I cannot do this alone. Loosen my grip on anger, a little at a time, and set me free. Amen.', note: 'If someone is hurting you, forgiveness does not require you to stay. In the US the National Domestic Violence Hotline is 1-800-799-7233.' },
  { slug: 'retirement', name: 'Retirement', symbol: 'sunset', short: 'A calling does not end with a job.', intro: 'Moses, Anna and Simeon did important things late in life. The psalm says the righteous still bear fruit in old age.', ideas: ['Thank God for the people you worked with, by name.', 'Rest for a season before you say yes to new things.', 'Find one younger person to encourage.'], read: ['Psalm 92:12-15', 'Isaiah 46:4', 'Luke 2:36-38'], prayer: 'Lord, thank you for the work of these years. Forgive what I left undone. Show me what this next season is for, and keep me useful, curious and kind. Amen.' },
];
export const OCCASION_BY_SLUG = new Map(OCCASIONS.map((o) => [o.slug, o]));
