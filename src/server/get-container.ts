import 'server-only';
import { getConfig } from '@/config/env';
import { Container } from '@/server/container';

// Kept on globalThis so dev hot reloads reuse the in-memory stores instead of resetting them.
const holder = globalThis as typeof globalThis & { __bookingContainer?: Container };

export function getContainer(): Container {
  holder.__bookingContainer ??= new Container(getConfig());
  return holder.__bookingContainer;
}
