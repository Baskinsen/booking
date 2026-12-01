import type { TimeRange } from '@/types/booking';

export interface NewCalendarEvent {
  readonly range: TimeRange;
  readonly summary: string;
  readonly description: string;
  readonly hostTimeZone: string;
  readonly attendee: { readonly name: string; readonly email: string };
  /** Unique per attempt; lets the calendar de-duplicate retried creates. */
  readonly requestId: string;
}

export interface CreatedCalendarEvent {
  readonly id: string;
  readonly meetingUrl: string;
}

/** The port the booking service talks to; Google Calendar in production. */
export interface CalendarGateway {
  busy(range: TimeRange): Promise<readonly TimeRange[]>;
  createEvent(event: NewCalendarEvent): Promise<CreatedCalendarEvent>;
}

export interface OutgoingEmail {
  readonly to: string;
  readonly subject: string;
  readonly text: string;
}

export interface Mailer {
  send(email: OutgoingEmail): Promise<void>;
}

/** Minimal key-value port backing the lock and the rate limiter. */
export interface KeyValueStore {
  /** Sets the key only if absent. Returns true when it was set. */
  setIfAbsent(key: string, value: string, ttlSeconds: number): Promise<boolean>;
  delete(keys: readonly string[]): Promise<void>;
  /** Increments a counter, starting its expiry on first use. Returns the new count. */
  increment(key: string, ttlSeconds: number): Promise<number>;
}
