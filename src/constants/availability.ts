import type { AvailabilityRules, MeetingLength } from '@/types/booking';

export const HOST_TIME_ZONE = 'Africa/Lagos';

export const MEETING_LENGTHS: readonly MeetingLength[] = [15, 30];
export const DEFAULT_LENGTH: MeetingLength = 30;

/** Evenings after the day job, plus Saturday late morning. */
export const AVAILABILITY: AvailabilityRules = {
  timeZone: HOST_TIME_ZONE,
  windows: [
    { weekday: 1, from: '19:00', to: '21:00' },
    { weekday: 2, from: '19:00', to: '21:00' },
    { weekday: 3, from: '19:00', to: '21:00' },
    { weekday: 4, from: '19:00', to: '21:00' },
    { weekday: 5, from: '19:00', to: '21:00' },
    { weekday: 6, from: '10:00', to: '14:00' },
  ],
  minNoticeMinutes: 12 * 60,
  horizonDays: 21,
};

/** How long a slot stays reserved in the store after booking, covering calendar lag. */
export const SLOT_HOLD_SECONDS = 15 * 60;
/** Lock granularity: every booking claims each 15-minute block it covers. */
export const SLOT_BLOCK_MINUTES = 15;

export const BOOKING_RATE_LIMITS = [
  { windowSeconds: 60 * 60, max: 5 },
  { windowSeconds: 24 * 60 * 60, max: 15 },
] as const;
export const SLOTS_RATE_LIMIT = { windowSeconds: 60, max: 30 } as const;

export const FIELD_LIMITS = { name: 80, email: 254, note: 1000 } as const;
