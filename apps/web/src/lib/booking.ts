import 'server-only';
import { createBooking, googleCalendar, memoryCalendar, memoryStore, upstashStore } from '@baskinsen/booking/server';
import { Redis } from '@upstash/redis';
import pino from 'pino';
import { readEnv } from '@/config/env';
import { SITE } from '@/constants/site';

const env = readEnv();

/** The booking API for this site, built once per server instance from the env and site constants. */
export const booking = createBooking({
  host: {
    name: SITE.ownerName,
    email: env.OWNER_EMAIL,
    timeZone: 'Africa/Lagos',
    title: SITE.ownerTitle,
    website: { url: SITE.portfolioUrl, label: 'ayooluwa.me' },
  },
  meeting: {
    title: 'Book a call',
    description: "A video call to talk through a project, a role, or something you're building.",
    lengths: [15, 30],
    defaultLength: 30,
  },
  availability: {
    weekly: {
      mon: ['19:00-21:00'],
      tue: ['19:00-21:00'],
      wed: ['19:00-21:00'],
      thu: ['19:00-21:00'],
      fri: ['19:00-21:00'],
      sat: ['10:00-14:00'],
    },
    minNoticeHours: 12,
    horizonDays: 21,
  },
  calendar:
    env.CALENDAR_DRIVER === 'google' && env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.GOOGLE_REFRESH_TOKEN
      ? googleCalendar({
          clientId: env.GOOGLE_CLIENT_ID,
          clientSecret: env.GOOGLE_CLIENT_SECRET,
          refreshToken: env.GOOGLE_REFRESH_TOKEN,
          calendarId: env.GOOGLE_CALENDAR_ID,
        })
      : memoryCalendar(),
  store:
    env.KV_REST_API_URL && env.KV_REST_API_TOKEN
      ? upstashStore(new Redis({ url: env.KV_REST_API_URL, token: env.KV_REST_API_TOKEN }))
      : memoryStore(),
  logger: pino({ level: env.LOG_LEVEL, base: { app: 'booking' } }),
});
