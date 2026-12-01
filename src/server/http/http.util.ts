import 'server-only';
import { BookingError } from '@/server/errors';
import type { ApiErrorBody, BookingErrorCode } from '@/types/booking';
import type { AppLogger } from '@/types/logger';

const STATUS: Record<BookingErrorCode, number> = {
  INVALID_INPUT: 422,
  SLOT_NOT_OFFERED: 422,
  SLOT_TAKEN: 409,
  RATE_LIMITED: 429,
  UPSTREAM_FAILED: 502,
};

/** The caller's IP as Vercel reports it; falls back to a shared bucket when absent. */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded || headers.get('x-real-ip') || 'unknown';
}

export function errorResponse(code: BookingErrorCode, message: string): Response {
  const body: ApiErrorBody = { error: { code, message } };
  const headers: HeadersInit = code === 'RATE_LIMITED' ? { 'retry-after': '3600' } : {};
  return Response.json(body, { status: STATUS[code], headers });
}

/** Maps a thrown error to a response; anything unexpected is logged and hidden. */
export function toErrorResponse(err: unknown, logger: AppLogger): Response {
  if (err instanceof BookingError) return errorResponse(err.code, err.message);
  logger.error({ err }, 'unhandled error');
  return errorResponse('UPSTREAM_FAILED', 'Something went wrong. Please try again.');
}
