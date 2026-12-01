# book.ayooluwa.me

Ayooluwa Babalola's self-hosted booking page, used in place of Cal.com. Visitors pick a 15 or 30 minute
call, see free times in their own time zone, and book instantly. The event goes on Ayooluwa's Google
Calendar with a Google Meet link, Google emails the visitor the invite, and Ayooluwa gets an email from
his own Gmail.

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4 · Google Calendar + Gmail APIs ·
Upstash Redis · Vercel.

## How it works

- **Availability** lives in [`src/constants/availability.ts`](src/constants/availability.ts):
  Mon–Fri 7–9 pm and Sat 10 am–2 pm (Africa/Lagos), 12 hours' notice, 3 weeks ahead.
- `GET /api/slots?length=30` builds the slots those rules offer and drops any that overlap the busy
  times from Google Calendar free/busy.
- `POST /api/bookings` (rate-limited per IP: 5 an hour, 15 a day) checks that the start is a slot the
  rules offer, then:
  1. claims each 15-minute block the meeting covers with `SET NX` in Redis, so of two simultaneous
     requests only one gets through;
  2. re-checks Google free/busy (catches anything booked elsewhere);
  3. creates the event with a Meet link and `sendUpdates=all` (Google emails the visitor the invite);
  4. emails the owner through Gmail.
  If anything fails, the claimed blocks are released. They expire on their own after 15 minutes,
  by which time the calendar event is the record, so cancelling in Google Calendar frees the slot.

Code layout follows the house standards: route handlers in `src/app/api` (parse, rate-limit, map
errors), business rules in `src/server/booking/booking.service.ts`, Google/Redis adapters behind
ports in `src/types/calendar.ts`, pure helpers in `src/lib`, types in `src/types`.

## Local development

```bash
pnpm install
cp .env.example .env.local   # or use CALENDAR_DRIVER=memory + OWNER_EMAIL for a fake calendar
pnpm dev
pnpm test        # unit tests: slot rules, double-booking lock, rate limiter
pnpm typecheck && pnpm lint
```

With `CALENDAR_DRIVER=memory` and no Redis variables, everything runs in memory (local only; the
config refuses this on Vercel).

## One-time Google setup (owner)

1. In [Google Cloud console](https://console.cloud.google.com/), create a project (e.g. "booking").
2. **APIs & Services → Library**: enable **Google Calendar API** and **Gmail API**.
3. **Google Auth Platform → Branding**: app name "Book a call", your email as support and developer
   contact. **Audience**: User type *External*, then **Publish app** (status *In production*).
   Publishing matters: in *Testing*, refresh tokens expire after 7 days. You don't need Google's
   verification because you're the only account that signs in. You'll see an "unverified app"
   warning once.
4. **Data access → Add scopes**: `.../auth/calendar.events`, `.../auth/calendar.freebusy`,
   `.../auth/gmail.send`.
5. **Clients → Create client → Desktop app**. Put the client ID and secret in `.env.local` as
   `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.
6. Run `pnpm google:auth`, sign in with the calendar's Google account, choose *Advanced → Go to
   Book a call*, and allow the three permissions. The script saves `GOOGLE_REFRESH_TOKEN` to `.env.local`.
7. Add the four values to Vercel (Production):

   ```bash
   vercel env add GOOGLE_CLIENT_ID production
   vercel env add GOOGLE_CLIENT_SECRET production
   vercel env add GOOGLE_REFRESH_TOKEN production
   vercel env add OWNER_EMAIL production
   vercel deploy --prod
   ```

## Environment

See [`.env.example`](.env.example). Redis comes from the Upstash integration in the Vercel
Marketplace (`KV_REST_API_URL` / `KV_REST_API_TOKEN`).
