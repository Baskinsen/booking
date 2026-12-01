'use client';

import { ArrowLeft, LoaderCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { FIELD_LIMITS } from '@/constants/availability';
import type { BookingFormValues, SubmitState } from '@/types/ui';

interface DetailsFormProps {
  readonly submit: SubmitState;
  readonly onBack: () => void;
  readonly onSubmit: (values: BookingFormValues) => void;
}

const inputClass =
  'w-full rounded-lg border border-line bg-transparent px-3 py-2 text-[15px] text-fg placeholder:text-faint transition-colors hover:border-line-strong focus:border-accent focus:outline-none';

export function DetailsForm({ submit, onBack, onSubmit }: DetailsFormProps) {
  const [values, setValues] = useState<BookingFormValues>({ name: '', email: '', note: '', website: '' });
  const busy = submit.status === 'submitting';

  function update(field: keyof BookingFormValues, value: string): void {
    setValues((v) => ({ ...v, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!busy) onSubmit(values);
  }

  return (
    <form onSubmit={handleSubmit} className="flex animate-pop flex-col gap-5" noValidate={false}>
      <button
        type="button"
        onClick={onBack}
        className="inline-flex w-fit items-center gap-1.5 font-mono text-[13px] text-muted transition-colors hover:text-fg"
      >
        <ArrowLeft className="size-3.5" strokeWidth={1.5} /> pick another time
      </button>

      <label className="flex flex-col gap-1.5">
        <span className="text-[14px] text-muted">Your name</span>
        <input
          required
          autoComplete="name"
          maxLength={FIELD_LIMITS.name}
          value={values.name}
          onChange={(e) => update('name', e.target.value)}
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-[14px] text-muted">Email</span>
        <input
          required
          type="email"
          autoComplete="email"
          maxLength={FIELD_LIMITS.email}
          value={values.email}
          onChange={(e) => update('email', e.target.value)}
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-[14px] text-muted">
          What would you like to talk about? <span className="text-faint">(optional)</span>
        </span>
        <textarea
          rows={4}
          maxLength={FIELD_LIMITS.note}
          value={values.note}
          onChange={(e) => update('note', e.target.value)}
          className={`${inputClass} resize-y`}
          placeholder="A line or two of context helps me prepare."
        />
      </label>
      {/* Honeypot: hidden from people and screen readers; bots tend to fill it. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        value={values.website}
        onChange={(e) => update('website', e.target.value)}
        className="absolute -left-[9999px] size-px opacity-0"
      />

      {submit.status === 'error' ? (
        <p role="alert" className="rounded-lg border border-danger/40 px-3 py-2 text-[14px] text-danger">
          {submit.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={busy}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 font-mono text-[14px] font-medium text-accent-ink transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {busy ? <LoaderCircle className="size-4 animate-spin" strokeWidth={2} aria-hidden /> : null}
        {busy ? 'Booking…' : 'Confirm booking'}
      </button>
    </form>
  );
}
