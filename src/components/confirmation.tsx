import { CalendarCheck2, Video } from 'lucide-react';
import { SITE } from '@/constants/site';
import { formatRange, timeZoneLabel } from '@/lib/format.util';
import type { ConfirmedBooking } from '@/types/booking';

interface ConfirmationProps {
  readonly booking: ConfirmedBooking;
  readonly email: string;
  readonly timeZone: string;
}

export function Confirmation({ booking, email, timeZone }: ConfirmationProps) {
  const range = { start: Date.parse(booking.start), end: Date.parse(booking.end) };
  return (
    <div className="flex animate-pop flex-col items-center px-6 py-14 text-center">
      <span className="grid size-12 place-items-center rounded-full border border-line bg-raised-2 text-live">
        <CalendarCheck2 className="size-5" strokeWidth={1.5} aria-hidden />
      </span>
      <h1 className="mt-5 text-2xl font-medium tracking-tight text-fg">You&apos;re booked</h1>
      <p className="mt-2 max-w-[440px] text-[15px] leading-relaxed text-muted">
        A Google Calendar invite with the Meet link is on its way to <span className="text-fg">{email}</span>.
      </p>
      <dl className="mt-8 w-full max-w-[440px] divide-y divide-line rounded-xl border border-line text-left text-[14px]">
        <div className="flex gap-4 px-4 py-3">
          <dt className="w-16 shrink-0 font-mono text-[12px] leading-6 text-faint">what</dt>
          <dd className="text-fg">Call with {SITE.ownerName}</dd>
        </div>
        <div className="flex gap-4 px-4 py-3">
          <dt className="w-16 shrink-0 font-mono text-[12px] leading-6 text-faint">when</dt>
          <dd className="text-fg">
            {formatRange(range, timeZone)}
            <span className="block text-muted">{timeZoneLabel(timeZone, range.start)}</span>
          </dd>
        </div>
        <div className="flex gap-4 px-4 py-3">
          <dt className="w-16 shrink-0 font-mono text-[12px] leading-6 text-faint">where</dt>
          <dd className="min-w-0 break-all text-fg">{booking.meetingUrl}</dd>
        </div>
      </dl>
      <a
        href={booking.meetingUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 font-mono text-[14px] font-medium text-accent-ink transition-opacity hover:opacity-90"
      >
        <Video className="size-4" strokeWidth={1.5} aria-hidden /> Open Google Meet
      </a>
      <a href={SITE.portfolioUrl} className="mt-4 font-mono text-[13px] text-muted transition-colors hover:text-fg">
        back to {SITE.portfolioUrl.replace('https://www.', '')}
      </a>
    </div>
  );
}
