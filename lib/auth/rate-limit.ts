import { redis } from '@/lib/redis/client';

/** Fixed-window rate limiter. Fail closed if Redis is unavailable. */
export async function enforceRateLimit(key: string, limit: number, windowSeconds: number) {
  const redisKey = `auth:rate:${key}`;
  const count = await redis.incr(redisKey);
  if (count === 1) await redis.expire(redisKey, windowSeconds);
  const ttl = await redis.ttl(redisKey);
  return { allowed: count <= limit, remaining: Math.max(0, limit - count), retryAfter: Math.max(1, ttl) };
}
