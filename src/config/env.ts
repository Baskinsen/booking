import 'server-only';
import { z } from 'zod';
import type { AppConfig } from '@/types/config';

const optionalText = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ? v : undefined));

const EnvSchema = z
  .object({
    VERCEL_ENV: optionalText,
    OWNER_NAME: z.string().trim().min(1).default('Ayooluwa Babalola'),
    OWNER_EMAIL: z.email(),
    CALENDAR_DRIVER: z.enum(['google', 'memory']).default('google'),
    GOOGLE_CLIENT_ID: optionalText,
    GOOGLE_CLIENT_SECRET: optionalText,
    GOOGLE_REFRESH_TOKEN: optionalText,
    GOOGLE_CALENDAR_ID: z.string().trim().min(1).default('primary'),
    UPSTASH_REDIS_REST_URL: optionalText,
    UPSTASH_REDIS_REST_TOKEN: optionalText,
    KV_REST_API_URL: optionalText,
    KV_REST_API_TOKEN: optionalText,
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
    const hasRedis = Boolean(
      (env.UPSTASH_REDIS_REST_URL ?? env.KV_REST_API_URL) && (env.UPSTASH_REDIS_REST_TOKEN ?? env.KV_REST_API_TOKEN),
    );
    if (deployed && !hasRedis) {
      ctx.addIssue({ code: 'custom', path: ['UPSTASH_REDIS_REST_URL'], message: 'Redis is required when deployed' });
    }
  });

export class ConfigError extends Error {
  readonly code = 'CONFIG_INVALID';
}

function parseConfig(source: NodeJS.ProcessEnv): AppConfig {
  const result = EnvSchema.safeParse(source);
  if (!result.success) {
    const problems = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new ConfigError(`Invalid environment: ${problems}`);
  }
  const env = result.data;
  const redisUrl = env.UPSTASH_REDIS_REST_URL ?? env.KV_REST_API_URL;
  const redisToken = env.UPSTASH_REDIS_REST_TOKEN ?? env.KV_REST_API_TOKEN;

  return {
    owner: { name: env.OWNER_NAME, email: env.OWNER_EMAIL },
    calendar:
      env.CALENDAR_DRIVER === 'google' && env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.GOOGLE_REFRESH_TOKEN
        ? {
            driver: 'google',
            google: {
              clientId: env.GOOGLE_CLIENT_ID,
              clientSecret: env.GOOGLE_CLIENT_SECRET,
              refreshToken: env.GOOGLE_REFRESH_TOKEN,
              calendarId: env.GOOGLE_CALENDAR_ID,
            },
          }
        : { driver: 'memory' },
    store: redisUrl && redisToken ? { driver: 'redis', url: redisUrl, token: redisToken } : { driver: 'memory' },
    logLevel: env.LOG_LEVEL,
  };
}

let cached: AppConfig | undefined;

/**
 * Validated configuration, parsed once per server instance. Read lazily (not at import) so
 * `next build` can prerender the static shell without secrets; the first request fails fast
 * with every missing variable named.
 */
export function getConfig(): AppConfig {
  cached ??= parseConfig(process.env);
  return cached;
}
