import 'server-only';
import { Redis } from '@upstash/redis';
import type { KeyValueStore } from '@/types/calendar';

/** Upstash Redis over REST: shared by every serverless instance. */
export class RedisStore implements KeyValueStore {
  private readonly redis: Redis;

  constructor(url: string, token: string) {
    this.redis = new Redis({ url, token, retry: { retries: 2 } });
  }

  async setIfAbsent(key: string, value: string, ttlSeconds: number): Promise<boolean> {
    const result = await this.redis.set(key, value, { nx: true, ex: ttlSeconds });
    return result === 'OK';
  }

  async delete(keys: readonly string[]): Promise<void> {
    if (keys.length > 0) await this.redis.del(...keys);
  }

  async increment(key: string, ttlSeconds: number): Promise<number> {
    const [count] = await this.redis.multi().incr(key).expire(key, ttlSeconds, 'NX').exec<[number, number]>();
    return count;
  }
}
