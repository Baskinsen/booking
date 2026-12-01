import { connection } from 'next/server';
import { booking } from '@/lib/booking';

// Free times change by the minute: answer at request time, never prerender.
export async function GET(request: Request): Promise<Response> {
  await connection();
  return booking.GET(request);
}

export async function POST(request: Request): Promise<Response> {
  return booking.POST(request);
}
