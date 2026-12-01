import 'server-only';
import { z } from 'zod';

/** An optional variable where an empty string (e.g. `KEY=`) counts as unset. */
const blankAsUnset = <T extends z.ZodType>(schema: T) =>
  z.preprocess((v) => (v === '' ? undefined : v), schema.optional());

const EnvSchema = z
  .object({
    VERCEL_ENV: blankAsUnset(z.string()),
    OWNER_EMAIL: z.email(),
    CALENDAR_DRIVER: z.enum(['google', 'memory']).default('google'),
    GOOGLE_CLIENT_ID: blankAsUnset(z.string()),
    GOOGLE_CLIENT_SECRET: blankAsUnset(z.string()),
    GOOGLE_REFRESH_TOKEN: blankAsUnset(z.string()),
    GOOGLE_CALENDAR_ID: z.string().default('primary'),
    KV_REST_API_URL: blankAsUnset(z.url()),
    KV_REST_API_TOKEN: blankAsUnset(z.string()),
    LOG_LEVEL: z.string().default('info'),
  })
  .superRefine((env, ctx) => {
    const deployed = env.VERCEL_ENV === 'production' || env.VERCEL_ENV === 'preview';
    if (env.CALENDAR_DRIVER === 'google') {
      for (const key of ['GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET', 'GOOGLE_REFRESH_TOKEN'] as const) {
        if (!env[key]) ctx.addIssue({ code: 'custom', path: [key], message: 'required when CALENDAR_DRIVER=google' });
      }
    } else if (deployed) {
      ctx.addIssue({ code: 'custom', path: ['CALENDAR_DRIVER'], message: 'memory is for local development only' });
    }
    if (deployed && !(env.KV_REST_API_URL && env.KV_REST_API_TOKEN)) {
      ctx.addIssue({ code: 'custom', path: ['KV_REST_API_URL'], message: 'Redis is required when deployed' });
    }
  });

export type Env = z.infer<typeof EnvSchema>;

/** Parses the environment once and fails fast, naming every missing or invalid variable. */
export function readEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const result = EnvSchema.safeParse(source);
  if (!result.success) {
    const problems = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`Invalid environment: ${problems}`);
  }
  return result.data;
}
