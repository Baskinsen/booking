import 'server-only';
import pino from 'pino';
import { AVAILABILITY } from '@/constants/availability';
import { BookingService } from '@/server/booking/booking.service';
import { GoogleCalendarGateway } from '@/server/calendar/google-calendar.gateway';
import { MemoryCalendarGateway } from '@/server/calendar/memory-calendar.gateway';
import { GoogleApiClient } from '@/server/google/google-api.client';
import { GmailMailer } from '@/server/mail/gmail.mailer';
import { MemoryMailer } from '@/server/mail/memory.mailer';
import { RateLimiter } from '@/server/rate-limit/rate-limiter';
import { MemoryStore } from '@/server/store/memory.store';
import { RedisStore } from '@/server/store/redis.store';
import type { AppConfig } from '@/types/config';
import type { CalendarGateway, KeyValueStore, Mailer } from '@/types/calendar';
import type { AppLogger } from '@/types/logger';

/** Composition root: builds the object graph once per server instance, from config. */
export class Container {
  readonly logger: AppLogger;
  readonly bookings: BookingService;
  readonly rateLimiter: RateLimiter;

  constructor(config: AppConfig) {
    this.logger = pino({ level: config.logLevel, base: { app: 'booking' } });

    let calendar: CalendarGateway;
    let mailer: Mailer;
    if (config.calendar.driver === 'google') {
      const api = new GoogleApiClient(config.calendar.google);
      calendar = new GoogleCalendarGateway(api, config.calendar.google.calendarId);
      mailer = new GmailMailer(api, config.owner);
    } else {
      calendar = new MemoryCalendarGateway();
      mailer = new MemoryMailer();
    }

    const store: KeyValueStore =
      config.store.driver === 'redis' ? new RedisStore(config.store.url, config.store.token) : new MemoryStore();

    this.rateLimiter = new RateLimiter(store);
    this.bookings = new BookingService({
      rules: AVAILABILITY,
      calendar,
      store,
      mailer,
      logger: this.logger,
      owner: config.owner,
    });
  }
}
