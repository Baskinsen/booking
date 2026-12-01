'use client';

import { dayLabel } from '@/lib/calendar-grid.util';
import { formatTime } from '@/lib/format.util';

interface TimeListProps {
  readonly day: string;
  readonly starts: readonly number[];
  readonly timeZone: string;
  readonly onPick: (start: number) => void;
}

export function TimeList({ day, starts, timeZone, onPick }: TimeListProps) {
  return (
    <div className="flex min-h-0 flex-col">
      <h2 className="text-[15px] font-medium text-fg">{dayLabel(day)}</h2>
      <ul className="mt-4 flex max-h-[360px] flex-col gap-2 overflow-y-auto pr-1">
        {starts.map((start) => (
          <li key={start}>
            <button
              type="button"
              onClick={() => onPick(start)}
              className="w-full rounded-lg border border-line py-2.5 font-mono text-[13px] text-fg transition-colors hover:border-accent hover:text-accent"
            >
              {formatTime(start, timeZone)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
