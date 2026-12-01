'use client';

import { ChevronDown } from 'lucide-react';
import { useMemo } from 'react';
import { timeZoneLabel } from '@/lib/format.util';

interface TimeZoneSelectProps {
  readonly value: string;
  readonly onChange: (timeZone: string) => void;
}

export function TimeZoneSelect({ value, onChange }: TimeZoneSelectProps) {
  const zones = useMemo(() => {
    const all = Intl.supportedValuesOf('timeZone');
    return all.includes(value) ? all : [value, ...all];
  }, [value]);

  return (
    <label className="relative block">
      <span className="sr-only">Your time zone</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full cursor-pointer appearance-none truncate rounded-lg border border-line bg-transparent py-1.5 pl-2.5 pr-8 text-[14px] text-fg transition-colors hover:border-line-strong"
      >
        {zones.map((zone) => (
          <option key={zone} value={zone} className="bg-raised text-fg">
            {timeZoneLabel(zone)}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted"
        strokeWidth={1.5}
        aria-hidden
      />
    </label>
  );
}
