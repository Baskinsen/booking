import { z } from 'zod';
import { FIELD_LIMITS, MEETING_LENGTHS } from '@/constants/availability';
import { isValidTimeZone } from '@/lib/time.util';
import type { MeetingLength } from '@/types/booking';

export const MeetingLengthSchema = z.coerce
  .number()
  .refine((n): n is MeetingLength => (MEETING_LENGTHS as readonly number[]).includes(n), 'Unsupported length');

export const BookingRequestSchema = z.object({
  start: z.iso.datetime(),
  length: MeetingLengthSchema,
  name: z.string().trim().min(1, 'Please add your name').max(FIELD_LIMITS.name),
  email: z.email('Please enter a valid email').max(FIELD_LIMITS.email),
  note: z.string().trim().max(FIELD_LIMITS.note).default(''),
  timeZone: z.string().refine(isValidTimeZone, 'Unknown time zone'),
  /** Honeypot: humans never see this field, so anything in it marks a bot. */
  website: z.string().max(0).optional(),
});
