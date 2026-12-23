import { redis } from "@/lib/redis/client";

export async function enforceRateLimit(
  key: string,
  limit: number,
  windowSeconds: number,
) {
  const redisKey = `auth:rate:${key}`;
  console.log(
    `Rate limit check for key: ${redisKey}, limit: ${limit}, window: ${windowSeconds}s`,
  );
  const count = await redis.incr(redisKey);
  if (count === 1) {
    await redis.expire(redisKey, windowSeconds);
  }

  const ttl = await redis.ttl(redisKey);

  return {
    allowed: count <= limit,
    remaining: Math.max(0, limit - count),
    retryAfter: Math.max(1, ttl),
  };
}
