# Selah

Read the Bible, pray through the day and keep the Christian year. Next.js 14, in the "third-day sun" design: now in Vatican gold, white and cardinal red.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

That is all. **No database or keys are needed** for the Bible, search, prayer times, reminders, calendar, stories, plans, quiz, highlights, notes or prayer list. The KJV, BSB and WEB texts are in the `bible` folder.

To put it online, import the folder into Vercel and press Deploy. **Keep the GitHub repository private**: the members' recordings and PDFs are in it.

## Switch things on

Copy `.env.example` to `.env.local` (or add the same names in Vercel) and restart.

| To turn on | Fill in |
|---|---|
| Sign-in and progress | `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` (see Database below) |
| Google button | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` |
| Google One Tap | `NEXT_PUBLIC_GOOGLE_CLIENT_ID` (same ID) |
| Sign-in codes by email | `RESEND_API_KEY`, `EMAIL_FROM` |
| Selah AI | `ANTHROPIC_API_KEY`, plus sign-in |
| Memberships | Sign-in, plus Paddle **or** Razorpay (below) |
| Donations | `NEXT_PUBLIC_PAYPAL_URL`, your PayPal link |
| Google Analytics | `NEXT_PUBLIC_GA_ID`, such as `G-ABC123XYZ` |

The sign-in button stays hidden until the first row is filled in. Set `NEXT_PUBLIC_SITE_URL` to your real address for the sitemap.

**To see everything as a member on your own computer**, put `SELAH_UNLOCK_ALL=1` in `.env.local`. Never set it on the live site.

New keys only take effect after another deploy.

## Database (Supabase)

One Supabase project holds accounts, progress, memberships and Selah AI limits. The website and the Android app share it.

1. In your Supabase project open **SQL Editor**, paste everything in `database/setup.sql` and press **Run**.
2. Press **Connect** at the top, choose **Transaction pooler**, and copy the address. Put your database password in it.
3. In Vercel, save it as `DATABASE_URL`. Make `BETTER_AUTH_SECRET` with `openssl rand -base64 32`, and set `BETTER_AUTH_URL` to your live address.
4. In Google Cloud, add `https://your-site.com/api/auth/callback/google` as a redirect address.

The setup file also closes the tables to Supabase's public web keys. Only this site's server can read them. To have the site check the database's identity as well, download the certificate from Supabase (Database settings, SSL) and paste it in `DATABASE_CA`.

## The Android app

The app is this same site with its own home, tabs, welcome and offline pages. The Bible and the free recordings are inside it. Sign-in, members' recordings and Selah AI come from your live site, so **the app must be built with your address**.

- **On GitHub:** add the two secrets named in `.github/workflows/android.yml`, then run Actions > Android app and give your address. It puts the new file at `public/app/selah.apk`, and your site then offers it.
- **On your computer:** `bash android/build.sh https://your-site.com` (what it needs is written at the top of that file).

**Keep the signing key and its password safe, and out of GitHub.** Android accepts an update only if it is signed with the same key.

`/app` is the download page. The strip at the top and the band at the end of each page come from `components/AppAd.tsx`. When the app is on Google Play, put its address in `NEXT_PUBLIC_PLAY_URL` and every button changes. Google Play has its own rules about selling memberships and taking donations inside apps, so read those before you submit it.

## Donations

`NEXT_PUBLIC_PAYPAL_URL` takes either kind of PayPal link. A `paypal.me` link lets people choose an amount on your page. A Donate button link (`https://www.paypal.com/donate/?hosted_button_id=…`) asks for the amount on PayPal.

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

A membership only switches on when a **signed** message arrives from the payment service. Nothing a visitor does in the browser can unlock it. Records are in the `memberships` table. Members see everything they have at `/benefits`.

## Recordings

Every recording exists twice: `media/anna` and `media/thomas`. People choose a voice on the welcome screen, on their progress page or in the player. The recordings and PDFs are outside the public folder. `/api/media/…` checks membership before it sends one.

To replace a recording (for example with a real person's voice), save an MP3 with the same file name, in that voice's folder, at a constant bit rate, then run `npm run clips`.

The voices were made with Supertonic 2. Its model licence (OpenRAIL-M) allows commercial use and asks you to say clearly that the voices are machine-made. The site says so on the plans page, the about page and in the player's help, so please keep that wording.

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
| The two voices | `content/voices.ts` |
| What Selah AI knows about the site | `content/ai.ts`, `lib/knowledge.ts` |
| Sign-in, progress, benefits pages | `components/Login.tsx`, `components/Account.tsx`, `components/Benefits.tsx` |
| App pages and look | `web/app/` |
| Android code | `android/` |
| Audio player | `lib/player.ts`, `components/Player.tsx` |

After editing content run `npm run check` and `npm test`. It makes sure every Bible reference exists and the feast dates are right.

## How saving works

Highlights, notes, plans, habits, prayers and reminder times are saved in the visitor's browser. When they sign in, `POST /api/sync` merges them with the `user_data` table, and the newest version of each item wins.

## Reminders

Two ways, and the page explains both. A calendar file (`.ics`) makes the visitor's own calendar remind them, even with the site closed. In the browser, a bell and message appear while Selah is open in a tab.

## Selah AI

Before it calls the model, the server looks up the verses named in the question, the best matching pages of Selah and today's date, so most answers take one call. The instructions are cached by the API, answers are sent as they are written, and the suggested questions are answered from the database for two weeks. Add facts about Selah in `content/ai.ts`. `npm test` asks 40 everyday questions and checks that the right page is found.

## The single-page version

`node web/build.mjs site https://your-page-address` makes `web/dist`, and `node web/build.mjs preview` makes `web/dist-app`, the app to click through. These are the versions used for the Claude artifacts. It takes no payments and has a switch to preview the free and member views.
