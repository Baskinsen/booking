import { BookingSection } from '@/components/booking-section';
import { booking } from '@/lib/booking';

// Next.js requires pages to be default exports. The shell is static; free times load in the browser.
export default function BookPage() {
  return (
    <div className="relative">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[420px]" />
      <section className="relative mx-auto w-full max-w-[1040px] px-5 pb-10 pt-6 sm:px-8 sm:pt-10">
        <p className="mb-5 font-mono text-[13px] text-muted">
          <span className="text-accent">$</span> book --with ayooluwa
          <span aria-hidden className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-blink bg-muted/60" />
        </p>
        <BookingSection config={booking.publicConfig} />
        <p className="mt-4 font-mono text-[12px] text-faint">
          Times are shown in your time zone. Evenings and Saturdays, Lagos time.
        </p>
      </section>
    </div>
  );
}
