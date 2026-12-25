# Selah

Read the Bible, pray through the day and keep the Christian year. Next.js 14, in the "third-day sun" design: now in Vatican gold, white and cardinal red.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

That is all. **No database or keys are needed** for the Bible, search, prayer times, reminders, calendar, stories, plans, quiz, highlights, notes or prayer list. The KJV, BSB and WEB texts are in the `bible` folder.

To put it online, import the folder into Vercel and press Deploy.

## Switch things on

Copy `.env.example` to `.env.local` (or add the same names in Vercel) and restart.

| To turn on | Fill in |
|---|---|
| Sign-in and sync | `MONGODB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` |
| Google button | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` |
| Google One Tap | `NEXT_PUBLIC_GOOGLE_CLIENT_ID` (same ID) |
| Sign-in emails | `RESEND_API_KEY`, `EMAIL_FROM` |
| Selah AI | `ANTHROPIC_API_KEY`, plus sign-in |
| Memberships | Sign-in, plus Paddle **or** Razorpay (below) |

The sign-in button stays hidden until the first row is filled in. Set `NEXT_PUBLIC_SITE_URL` to your real address for the sitemap.

**To see everything as a member on your own computer**, put `SELAH_UNLOCK_ALL=1` in `.env.local`. Never set it on the live site.

## Selah Plus (memberships)

Prices, free limits and the comparison table are in `content/membership.ts`: $9.99 a month, $59.99 a year, $99.99 a year for a family of 6. All start with 7 free days.

Choose one payment service.

### Paddle (sells for you and handles sales tax)
1. In Paddle, make one product with three prices: monthly, yearly, family. Give each a 7-day trial with a card.
2. Fill in `PADDLE_API_KEY`, `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN` and the three `PADDLE_PRICE_…` IDs.
3. Add a notification to `https://your-domain.com/api/membership/webhook` for every `subscription.*` event, and put its secret in `PADDLE_WEBHOOK_SECRET`.
4. Test with `PADDLE_ENV=sandbox` and sandbox keys first. Remove that line to go live.
5. Paddle reviews your site. It looks for terms, refunds and privacy, which are at `/terms` and `/privacy`. Fill in `NEXT_PUBLIC_SELLER_NAME` and `NEXT_PUBLIC_CONTACT_EMAIL` first.

### Razorpay
1. Ask Razorpay to turn on international cards and recurring payments in USD for your account.
2. Make three plans in USD, and fill in `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and the three `RAZORPAY_PLAN_…` IDs.
3. Add a webhook to the same address for every `subscription.*` event, with its secret in `RAZORPAY_WEBHOOK_SECRET`.
4. Razorpay does not work out US sales tax for you.

A membership only switches on when a **signed** message arrives from the payment service. Nothing a visitor does in the browser can unlock it. Records are in the `memberships` collection.

## Recordings

The recordings and PDFs are in `/media`, outside the public folder. `/api/media/…` checks membership before it sends one.

To replace a recording (for example with a real person's voice), save an MP3 with the same file name at a constant bit rate, then run `npm run clips`.

The voices are from Kokoro (Apache 2.0 licence, so they can be used commercially). The site says they are computer-made.

## Where things are

| What | File |
|---|---|
| Colors, fonts, all styles | `app/globals.css` |
| Symbols cut from the sun | `components/Symbol.tsx` |
| Opening animation | `components/Intro.tsx` |
| Home hero and day dial | `components/Home.tsx`, `components/Dial.tsx` |
| Holy days and dates | `content/days.ts`, `lib/church-year.ts` |
| Practices and occasions | `content/practices.ts` |
| Prayers and prayer times | `content/prayers.ts` |
| Stories and their pictures | `content/stories.ts` |
| Quiz | `content/quiz.ts` (put the right answer first) |
| Reading plans | `content/plans.ts` |
| Names, basics, daily verses | `content/learn.ts` |
| Spotify playlists | `lib/playlists.ts` (paste a link into `spotifyUrl`) |
| Reminders | `lib/reminders.ts` |
| Daily Five | `content/daily.ts`, `components/DailyFive.tsx` |
| Journeys | `content/journeys.ts`, `content/journey-text.ts` |
| Sleep | `content/sleep.ts`, `content/sleep-text.ts` |
| Prices and what is free | `content/membership.ts` |
| Streaks and milestones | `lib/habit.ts` |
| Audio player | `lib/player.ts`, `components/Player.tsx` |

After editing content run `npm run check` and `npm test`. It makes sure every Bible reference exists and the feast dates are right.

## How saving works

Highlights, notes, plans, habits, prayers and reminder times are saved in the visitor's browser. When they sign in, `POST /api/sync` merges them with the `user_data` collection, and the newest version of each item wins.

## Reminders

Two ways, and the page explains both. A calendar file (`.ics`) makes the visitor's own calendar remind them, even with the site closed. In the browser, a bell and message appear while Selah is open in a tab.

## Reading from MongoDB instead (optional)

`npm run data:fetch`, `npm run data:import`, then set `BIBLE_SOURCE=mongodb`.

## The single-page version

`node web/build.mjs https://your-page-address` makes `web/dist`, the version used for the Claude artifact. It takes no payments and has a switch to preview the free and member views.
