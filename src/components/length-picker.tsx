'use client';

import { MEETING_LENGTHS } from '@/constants/availability';
import type { MeetingLength } from '@/types/booking';

interface LengthPickerProps {
  readonly value: MeetingLength;
  readonly onChange: (length: MeetingLength) => void;
}

export function LengthPicker({ value, onChange }: LengthPickerProps) {
  return (
    <div role="radiogroup" aria-label="Meeting length" className="inline-flex rounded-lg border border-line p-0.5">
      {MEETING_LENGTHS.map((length) => {
        const active = length === value;
        return (
          <button
            key={length}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(length)}
            className={`rounded-md px-3 py-1 font-mono text-[13px] transition-colors ${
              active ? 'bg-raised-2 text-fg' : 'text-muted hover:text-fg'
            }`}
          >
            {length} min
          </button>
        );
      })}
    </div>
  );
}
