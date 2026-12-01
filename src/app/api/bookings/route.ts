import { BOOKING_RATE_LIMITS } from '@/constants/availability';
import { BookingRequestSchema } from '@/lib/booking-schema';
import { getContainer } from '@/server/get-container';
import { clientIp, errorResponse, toErrorResponse } from '@/server/http/http.util';

const MAX_BODY_BYTES = 8_192;

/** POST /api/bookings — books a slot instantly and returns the Meet link. */
export async function POST(request: Request): Promise<Response> {
  const container = getContainer();
  try {
    const allowed = await container.rateLimiter.allow('book', clientIp(request.headers), BOOKING_RATE_LIMITS);
    if (!allowed) return errorResponse('RATE_LIMITED', 'Too many booking attempts. Please try again later.');

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return errorResponse('INVALID_INPUT', 'Request is too large.');
    let json: unknown;
    try {
      json = JSON.parse(raw);
    } catch {
      return errorResponse('INVALID_INPUT', 'Request body must be JSON.');
    }

    const parsed = BookingRequestSchema.safeParse(json);
    if (!parsed.success) {
      return errorResponse('INVALID_INPUT', parsed.error.issues[0]?.message ?? 'Invalid booking details.');
    }
    const { start, length, name, email, note, timeZone } = parsed.data;

    const booking = await container.bookings.book({ start, length, name, email, note, timeZone });
    return Response.json(booking, { status: 201 });
  } catch (err) {
    return toErrorResponse(err, container.logger);
  }
}
