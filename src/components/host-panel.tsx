import { Clock3, Globe2, Video } from 'lucide-react';
import type { ReactNode } from 'react';
import { SITE } from '@/constants/site';

interface HostPanelProps {
  /** Length picker, or the chosen length once a slot is picked. */
  readonly length: ReactNode;
  /** Time zone picker. */
  readonly timeZone: ReactNode;
  /** Extra rows shown after a slot is picked (date and time). */
  readonly children?: ReactNode;
}

/** Left column: who the call is with and what it is. */
export function HostPanel({ length, timeZone, children }: HostPanelProps) {
  return (
    <div className="flex flex-col gap-6 border-b border-line p-6 md:border-b-0 md:border-r">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full border border-line bg-raised-2 font-mono text-[13px] text-fg">
          {SITE.ownerInitials}
        </span>
        <div>
          <p className="text-[15px] font-medium text-fg">{SITE.ownerName}</p>
          <p className="font-mono text-[12px] text-muted">{SITE.ownerTitle}</p>
        </div>
      </div>
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-fg">Book a call</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          A video call to talk through a project, a role, or something you&apos;re building.
        </p>
      </div>
      <ul className="flex flex-col gap-4 text-[14px] text-muted">
        <li className="flex items-start gap-3">
          <Clock3 className="mt-1.5 size-4 shrink-0" strokeWidth={1.5} aria-hidden />
          <div className="min-w-0 flex-1">{length}</div>
        </li>
        <li className="flex items-center gap-3">
          <Video className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
          <span>Google Meet</span>
        </li>
        <li className="flex items-start gap-3">
          <Globe2 className="mt-2 size-4 shrink-0" strokeWidth={1.5} aria-hidden />
          <div className="min-w-0 flex-1">{timeZone}</div>
        </li>
        {children}
      </ul>
    </div>
  );
}
