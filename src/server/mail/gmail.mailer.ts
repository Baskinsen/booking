import 'server-only';
import { z } from 'zod';
import { encodeMimeMessage } from '@/lib/mime.util';
import type { GoogleApiClient } from '@/server/google/google-api.client';
import type { Mailer, OutgoingEmail } from '@/types/calendar';

const SEND_URL = 'https://gmail.googleapis.com/gmail/v1/users/me/messages/send';
const SendResponse = z.object({ id: z.string() });

/** Sends plain-text mail from the owner's own Gmail account. */
export class GmailMailer implements Mailer {
  constructor(
    private readonly api: GoogleApiClient,
    private readonly from: { name: string; email: string },
  ) {}

  async send(email: OutgoingEmail): Promise<void> {
    const raw = encodeMimeMessage({ from: this.from, to: email.to, subject: email.subject, text: email.text });
    await this.api.request(SEND_URL, { method: 'POST', body: { raw } }, SendResponse);
  }
}
