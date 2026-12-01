import { connection, type NextRequest } from 'next/server';
import { HOST_TIME_ZONE, SLOTS_RATE_LIMIT } from '@/constants/availability';
import { MeetingLengthSchema } from '@/lib/booking-schema';
import { getContainer } from '@/server/get-container';
import { clientIp, errorResponse, toErrorResponse } from '@/server/http/http.util';
import type { SlotsResponse } from '@/types/booking';

/** GET /api/slots?length=30 — free slot starts over the booking horizon. */
export async function GET(request: NextRequest): Promise<Response> {
  // Free times change by the minute: always answer at request time, never prerender.
  await connection();
  const container = getContainer();
  try {
    const length = MeetingLengthSchema.safeParse(request.nextUrl.searchParams.get('length'));
    if (!length.success) return errorResponse('INVALID_INPUT', 'length must be 15 or 30');

    const allowed = await container.rateLimiter.allow('slots', clientIp(request.headers), [SLOTS_RATE_LIMIT]);
    if (!allowed) return errorResponse('RATE_LIMITED', 'Too many requests. Please wait a minute.');

    const slots = await container.bookings.freeSlots(length.data);
    const body: SlotsResponse = {
      length: length.data,
      hostTimeZone: HOST_TIME_ZONE,
      generatedAt: new Date().toISOString(),
      slots: slots.map((s) => new Date(s.start).toISOString()),
    };
    return Response.json(body, { headers: { 'cache-control': 'no-store' } });
  } catch (err) {
    return toErrorResponse(err, container.logger);
  }
}
