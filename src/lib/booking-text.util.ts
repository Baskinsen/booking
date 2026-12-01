import { SITE } from '@/constants/site';
import { formatRange } from '@/lib/format.util';
import type { BookingRequest, TimeRange } from '@/types/booking';
import type { OutgoingEmail } from '@/types/calendar';

export function eventSummary(request: BookingRequest, ownerName: string): string {
  const ownerFirst = ownerName.split(' ')[0] ?? ownerName;
  return `${request.name} × ${ownerFirst}: ${request.length} min call`;
}

export function eventDescription(request: BookingRequest, range: TimeRange): string {
  return [
    request.note ? `Note from ${request.name}:\n${request.note}` : `No note left.`,
    '',
    `Guest's time: ${formatRange(range, request.timeZone)} (${request.timeZone})`,
    `Booked via ${SITE.url.replace('https://', '')}`,
  ].join('\n');
}

export function ownerNotification(
  request: BookingRequest,
  range: TimeRange,
  meetingUrl: string,
  owner: { email: string; timeZone: string },
): OutgoingEmail {
  return {
    to: owner.email,
    subject: `New booking: ${request.name}, ${formatRange(range, owner.timeZone)}`,
    text: [
      `${request.name} <${request.email}> booked a ${request.length} minute call.`,
      '',
      `When: ${formatRange(range, owner.timeZone)} (${owner.timeZone})`,
      `Their time: ${formatRange(range, request.timeZone)} (${request.timeZone})`,
      `Google Meet: ${meetingUrl}`,
      '',
      request.note ? `Note:\n${request.note}` : 'No note left.',
      '',
      'The event is on your Google Calendar and the guest has the invite.',
    ].join('\n'),
  };
}
