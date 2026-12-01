import type { SlotsResponse } from '@/types/booking';

export type SlotsState =
  | { readonly status: 'loading' }
  | { readonly status: 'error'; readonly message: string }
  | { readonly status: 'ready'; readonly data: SlotsResponse };

export interface BookingFormValues {
  readonly name: string;
  readonly email: string;
  readonly note: string;
  readonly website: string;
}

export type SubmitState =
  | { readonly status: 'idle' }
  | { readonly status: 'submitting' }
  | { readonly status: 'error'; readonly message: string; readonly slotGone: boolean };
