import "server-only";
import Redis from "ioredis";

const globalForRedis = globalThis as typeof globalThis & {
  redis?: Redis;
};

function createRedisClient(): Redis {
  const url = process.env.REDIS_URL;

  if (!url) {
    throw new Error("REDIS_URL is required");
  }

  const client = new Redis(url, {
    maxRetriesPerRequest: 2,
    enableReadyCheck: true,
    connectTimeout: 5000,
    retryStrategy(times) {
      return times <= 3 ? 1000 : null;
    },
  });

  client.on("connect", () => console.log("[Redis] connected"));
  client.on("reconnecting", (ms: number) =>
    console.log(`[Redis] reconnecting in ${ms}ms`),
  );
  client.on("end", () =>
    console.log("[Redis] connection ended, status:", client.status),
  );

  client.on("error", (error) => {
    console.error("[Redis] Connection error:", error.message);
  });

  return client;
}

export const redis = globalForRedis.redis ?? createRedisClient();

if (process.env.NODE_ENV !== "production") {
  globalForRedis.redis = redis;
}
