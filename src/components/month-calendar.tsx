'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { monthGrid, monthLabel, shiftMonth } from '@/lib/calendar-grid.util';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

interface MonthCalendarProps {
  readonly month: string;
  readonly firstMonth: string;
  readonly lastMonth: string;
  readonly availableDays: ReadonlySet<string>;
  readonly selectedDay: string | null;
  readonly today: string;
  readonly onMonthChange: (month: string) => void;
  readonly onSelectDay: (day: string) => void;
}

export function MonthCalendar({
  month,
  firstMonth,
  lastMonth,
  availableDays,
  selectedDay,
  today,
  onMonthChange,
  onSelectDay,
}: MonthCalendarProps) {
  const cells = monthGrid(month);
  const canGoBack = month > firstMonth;
  const canGoForward = month < lastMonth;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-[15px] font-medium text-fg">{monthLabel(month)}</h2>
        <div className="flex gap-1">
          <button
            type="button"
            aria-label="Previous month"
            disabled={!canGoBack}
            onClick={() => onMonthChange(shiftMonth(month, -1))}
            className="grid size-8 place-items-center rounded-lg text-muted transition-colors hover:bg-raised-2 hover:text-fg disabled:pointer-events-none disabled:opacity-30"
          >
            <ChevronLeft className="size-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label="Next month"
            disabled={!canGoForward}
            onClick={() => onMonthChange(shiftMonth(month, 1))}
            className="grid size-8 place-items-center rounded-lg text-muted transition-colors hover:bg-raised-2 hover:text-fg disabled:pointer-events-none disabled:opacity-30"
          >
            <ChevronRight className="size-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((d) => (
          <div key={d} className="pb-2 font-mono text-[11px] uppercase tracking-wide text-faint">
            {d}
          </div>
        ))}
        {cells.map((day, i) => {
          if (!day) return <div key={`pad-${i}`} />;
          const available = availableDays.has(day);
          const selected = day === selectedDay;
          const dayNumber = Number(day.slice(8));
          return (
            <button
              key={day}
              type="button"
              disabled={!available}
              aria-pressed={selected}
              aria-label={`${day}${available ? ', has free times' : ''}`}
              onClick={() => onSelectDay(day)}
              className={`relative aspect-square rounded-lg text-[14px] tabular-nums transition-colors ${
                selected
                  ? 'bg-accent font-medium text-accent-ink'
                  : available
                    ? 'bg-accent/12 font-medium text-fg hover:bg-accent/25'
                    : 'text-faint'
              }`}
            >
              {dayNumber}
              {day === today ? (
                <span
                  aria-hidden
                  className={`absolute bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full ${selected ? 'bg-accent-ink' : 'bg-muted'}`}
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
