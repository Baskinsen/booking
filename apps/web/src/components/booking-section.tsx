'use client';

import { BookingWidget, type PublicBookingConfig } from '@baskinsen/booking/react';
import { useTheme } from '@/hooks/use-theme';

interface BookingSectionProps {
  readonly config: PublicBookingConfig;
}

/** The library widget, following this site's own light/dark toggle. */
export function BookingSection({ config }: BookingSectionProps) {
  const theme = useTheme() ?? 'dark';
  return <BookingWidget endpoint="/api/booking" config={config} theme={theme} />;
}
