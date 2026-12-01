# book.ayooluwa.me

Ayooluwa Babalola's booking page. Visitors pick a 15 or 30 minute call in their own time zone and
it's booked instantly on his Google Calendar with a Google Meet link.

Built on [**Tidyslot**](https://github.com/Baskinsen/tidyslot) ([tidyslot.ayooluwa.me](https://tidyslot.ayooluwa.me)).
This repo is just the configuration and the page around it:

| File | What it does |
| --- | --- |
| [`src/lib/booking.ts`](src/lib/booking.ts) | Hours (Mon–Fri 7–9 pm, Sat 10 am–2 pm, Africa/Lagos), lengths, notice, Google Calendar and Redis |
| [`src/app/api/booking/[...path]/route.ts`](src/app/api/booking/[...path]/route.ts) | Mounts Tidyslot's API under `/api/booking` |
| [`src/app/page.tsx`](src/app/page.tsx) | The page with the booking widget |
| [`src/config/env.ts`](src/config/env.ts) | Validates the environment at startup |

## Develop

```bash
pnpm install
pnpm dev
```

For a fake calendar, put `CALENDAR_DRIVER=memory` and `OWNER_EMAIL=you@example.com` in `.env.local`.
The real settings are listed in [`.env.example`](.env.example). Mint the Google refresh token with
`pnpm google:auth`.

## Deploy

Vercel project `booking` (repo root). Environment: `OWNER_EMAIL`, `GOOGLE_CLIENT_ID`,
`GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`, plus `KV_REST_API_URL` / `KV_REST_API_TOKEN` from
the Upstash integration.
