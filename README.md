# booking

Self-hosted booking, a small alternative to Cal.com. Visitors pick a time in their own time zone
and the call lands on your Google Calendar with a Google Meet link.

| Folder | What it is |
| --- | --- |
| [`packages/booking`](packages/booking) | **`@baskinsen/booking`**: the library (server handlers, React widget, Google auth CLI). See its [README](packages/booking/README.md) to use it in your own app. |
| [`apps/web`](apps/web) | [book.ayooluwa.me](https://book.ayooluwa.me), Ayooluwa's booking page, built on the library and the reference example |

## Develop

```bash
pnpm install
pnpm test          # library unit and API tests
pnpm build         # library, then the site
pnpm dev           # the site on localhost (library built first: pnpm --filter @baskinsen/booking build)
```

For a fake calendar locally, put `CALENDAR_DRIVER=memory` and `OWNER_EMAIL=you@example.com` in
`apps/web/.env.local`. See [`apps/web/.env.example`](apps/web/.env.example) for the real settings.

## Deploy (apps/web on Vercel)

Vercel project root directory: `apps/web`. Its build script builds the library first. Environment:
`OWNER_EMAIL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`, plus
`KV_REST_API_URL` / `KV_REST_API_TOKEN` from the Upstash integration.
