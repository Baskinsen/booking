import type { AvailabilityRules } from '@/types/booking';
import type { CalendarGateway, KeyValueStore, Mailer } from '@/types/calendar';
import type { AppLogger } from '@/types/logger';

export interface BookingServiceDeps {
  readonly rules: AvailabilityRules;
  readonly calendar: CalendarGateway;
  readonly store: KeyValueStore;
  readonly mailer: Mailer;
  readonly logger: AppLogger;
  readonly owner: { readonly name: string; readonly email: string };
  readonly now?: () => number;
}
