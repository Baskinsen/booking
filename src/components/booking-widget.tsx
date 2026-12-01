'use client';

import { CalendarDays, LoaderCircle } from 'lucide-react';
import { useMemo, useState, type ReactNode } from 'react';
import { Confirmation } from '@/components/confirmation';
import { DetailsForm } from '@/components/details-form';
import { HostPanel } from '@/components/host-panel';
import { LengthPicker } from '@/components/length-picker';
import { MonthCalendar } from '@/components/month-calendar';
import { TimeList } from '@/components/time-list';
import { TimeZoneSelect } from '@/components/time-zone-select';
import { DEFAULT_LENGTH } from '@/constants/availability';
import { useSlots } from '@/hooks/use-slots';
import { useVisitorTimeZone } from '@/hooks/use-visitor-time-zone';
import { createBooking } from '@/lib/api-client';
import { ApiRequestError } from '@/lib/api-error';
import { groupByDay, monthOf } from '@/lib/calendar-grid.util';
import { dayKey, formatRange } from '@/lib/format.util';
import type { ConfirmedBooking, MeetingLength } from '@/types/booking';
import type { BookingFormValues, SubmitState } from '@/types/ui';

export function BookingWidget() {
  const visitorZone = useVisitorTimeZone();
  const [chosenZone, setChosenZone] = useState<string | null>(null);
  const [length, setLength] = useState<MeetingLength>(DEFAULT_LENGTH);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [viewMonth, setViewMonth] = useState<string | null>(null);
  const [pickedStart, setPickedStart] = useState<number | null>(null);
  const [submit, setSubmit] = useState<SubmitState>({ status: 'idle' });
  const [booked, setBooked] = useState<{ booking: ConfirmedBooking; email: string } | null>(null);
  const { state: slots, reload } = useSlots(length);

  const timeZone = chosenZone ?? visitorZone;
  const days = useMemo(
    () => (slots.status === 'ready' && timeZone ? groupByDay(slots.data.slots, timeZone) : new Map<string, number[]>()),
    [slots, timeZone],
  );

  if (!timeZone) return <CardSkeleton />;

  if (booked) {
    return (
      <Card>
        <Confirmation booking={booked.booking} email={booked.email} timeZone={timeZone} />
      </Card>
    );
  }

  const dayKeys = [...days.keys()].sort();
  const today = slots.status === 'ready' ? dayKey(Date.parse(slots.data.generatedAt), timeZone) : '';
  const activeDay = selectedDay && days.has(selectedDay) ? selectedDay : (dayKeys[0] ?? null);
  const firstMonth = monthOf(today);
  const lastMonth = dayKeys.length > 0 ? monthOf(dayKeys[dayKeys.length - 1] ?? today) : firstMonth;
  const month = viewMonth ?? (activeDay ? monthOf(activeDay) : firstMonth);

  function changeLength(next: MeetingLength): void {
    setLength(next);
    setPickedStart(null);
    setSubmit({ status: 'idle' });
  }

  async function book(values: BookingFormValues): Promise<void> {
    if (pickedStart === null || !timeZone) return;
    setSubmit({ status: 'submitting' });
    try {
      const booking = await createBooking({
        start: new Date(pickedStart).toISOString(),
        length,
        name: values.name,
        email: values.email,
        note: values.note,
        timeZone,
        website: values.website,
      });
      setBooked({ booking, email: values.email });
    } catch (err) {
      const slotGone = err instanceof ApiRequestError && (err.code === 'SLOT_TAKEN' || err.code === 'SLOT_NOT_OFFERED');
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setSubmit({ status: 'error', message, slotGone });
      if (slotGone) reload();
    }
  }

  const picked = pickedStart === null ? null : { start: pickedStart, end: pickedStart + length * 60_000 };

  return (
    <Card>
      <div className="grid md:grid-cols-[300px_1fr]">
        <HostPanel
          length={picked ? <span className="leading-8">{length} min</span> : <LengthPicker value={length} onChange={changeLength} />}
          timeZone={<TimeZoneSelect value={timeZone} onChange={setChosenZone} />}
        >
          {picked ? (
            <li className="flex items-start gap-3 text-fg">
              <CalendarDays className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
              <span>{formatRange(picked, timeZone)}</span>
            </li>
          ) : null}
        </HostPanel>

        <div className="p-6">
          {picked ? (
            <div className="max-w-[440px]">
              <DetailsForm
                submit={submit}
                onBack={() => {
                  setPickedStart(null);
                  setSubmit({ status: 'idle' });
                }}
                onSubmit={(values) => void book(values)}
              />
            </div>
          ) : slots.status === 'loading' ? (
            <div className="grid min-h-[360px] place-items-center text-muted">
              <LoaderCircle className="size-5 animate-spin" strokeWidth={1.5} aria-label="Loading free times" />
            </div>
          ) : slots.status === 'error' ? (
            <div className="grid min-h-[360px] place-items-center text-center">
              <div>
                <p className="text-[15px] text-muted">{slots.message}</p>
                <button type="button" onClick={reload} className="mt-3 font-mono text-[13px] text-accent hover:underline">
                  try again
                </button>
              </div>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1fr_200px]">
              <MonthCalendar
                month={month}
                firstMonth={firstMonth}
                lastMonth={lastMonth}
                availableDays={new Set(dayKeys)}
                selectedDay={activeDay}
                today={today}
                onMonthChange={setViewMonth}
                onSelectDay={(day) => {
                  setSelectedDay(day);
                  setViewMonth(monthOf(day));
                }}
              />
              {activeDay ? (
                <TimeList
                  day={activeDay}
                  starts={days.get(activeDay) ?? []}
                  timeZone={timeZone}
                  onPick={(start) => {
                    setSubmit({ status: 'idle' });
                    setPickedStart(start);
                  }}
                />
              ) : (
                <p className="text-[15px] text-muted">No free times in the next three weeks. Please email me instead.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

function Card({ children }: { readonly children: ReactNode }) {
  return <div className="overflow-hidden rounded-xl border border-line bg-raised">{children}</div>;
}

function CardSkeleton() {
  return (
    <Card>
      <div className="grid min-h-[480px] place-items-center text-muted">
        <LoaderCircle className="size-5 animate-spin" strokeWidth={1.5} aria-label="Loading" />
      </div>
    </Card>
  );
}
