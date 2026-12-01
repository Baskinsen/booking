import { ApiRequestError } from '@/lib/api-error';
import type { ApiErrorBody, BookingRequest, ConfirmedBooking, MeetingLength, SlotsResponse } from '@/types/booking';

function isApiErrorBody(value: unknown): value is ApiErrorBody {
  if (typeof value !== 'object' || value === null || !('error' in value)) return false;
  const error = value.error;
  return typeof error === 'object' && error !== null && 'code' in error && 'message' in error;
}

async function readJson<T>(response: Response): Promise<T> {
  const body: unknown = await response.json().catch(() => undefined);
  if (!response.ok) {
    if (isApiErrorBody(body)) throw new ApiRequestError(body.error.code, body.error.message);
    throw new ApiRequestError('UPSTREAM_FAILED', 'Something went wrong. Please try again.');
  }
  // Our own API's success shape, defined by the route handlers in this repo.
  return body as T;
}

export async function fetchSlots(length: MeetingLength, signal: AbortSignal): Promise<SlotsResponse> {
  const response = await fetch(`/api/slots?length=${length}`, { signal, cache: 'no-store' });
  return readJson<SlotsResponse>(response);
}

export async function createBooking(request: BookingRequest & { website: string }): Promise<ConfirmedBooking> {
  const response = await fetch('/api/bookings', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(request),
  });
  return readJson<ConfirmedBooking>(response);
}
