import type { Metadata } from 'next';
import { SITE } from '@/constants/site';

export const metadata: Metadata = { title: `Privacy · Book a call · ${SITE.ownerName}` };

// Next.js requires pages to be default exports.
export default function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-[680px] px-5 pb-16 pt-6 text-[16px] leading-[1.65] text-muted sm:px-8 sm:pt-10">
      <p className="font-mono text-[13px]">
        <span className="text-accent">$</span> cat privacy.md
      </p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight text-fg">Privacy and terms</h1>
      <p className="mt-6">
        This booking page is run by {SITE.ownerName} for scheduling calls with him. It is not a commercial
        service and nobody else&apos;s data is processed through it.
      </p>
      <h2 className="mt-8 text-lg font-medium text-fg">What is collected</h2>
      <p className="mt-2">
        When you book, the name, email address and note you enter, the time you picked and your time zone. Your
        IP address is used briefly to limit repeated requests and is not stored with the booking.
      </p>
      <h2 className="mt-8 text-lg font-medium text-fg">How it is used</h2>
      <p className="mt-2">
        The booking becomes an event on {SITE.ownerName}&apos;s Google Calendar, with you invited and a Google
        Meet link attached. Google sends you the invite, and he receives a copy by email. The details are used
        only to hold and prepare for the call. They are never sold or shared for marketing.
      </p>
      <h2 className="mt-8 text-lg font-medium text-fg">Google data</h2>
      <p className="mt-2">
        The app reads only free/busy times from his own calendar, creates the booked event, and sends him the
        notification email from his own Gmail. It does not read anyone else&apos;s Google data. Its use of
        information received from Google APIs adheres to the Google API Services User Data Policy, including
        the Limited Use requirements.
      </p>
      <h2 className="mt-8 text-lg font-medium text-fg">Removing your details</h2>
      <p className="mt-2">
        Decline or delete the invite to cancel. To have the event and your details removed, reply to the
        invite or email him through{' '}
        <a href={SITE.portfolioUrl} className="text-fg underline underline-offset-4">
          {SITE.portfolioUrl.replace('https://www.', '')}
        </a>
        .
      </p>
      <h2 className="mt-8 text-lg font-medium text-fg">Terms</h2>
      <p className="mt-2">
        Book only calls you mean to attend, and keep the note relevant. Bookings may be declined or moved.
      </p>
    </article>
  );
}
