import "dotenv/config";
import Redis from "ioredis";

async function main() {
  const url = process.env.REDIS_URL;

  if (!url) {
    throw new Error("REDIS_URL is missing from .env");
  }

  const redis = new Redis(url, {
    connectTimeout: 5000,
    maxRetriesPerRequest: 1,
    retryStrategy: () => null,
  });

  redis.on("error", (error) => {
    console.error("[Redis] Connection error:", error.message);
  });

  try {
    const pong = await redis.ping();
    console.log("Connection:", pong);

    await redis.set("test:connection", "working", "EX", 30);
    const value = await redis.get("test:connection");
    console.log("Write/read:", value === "working" ? "PASSED" : "FAILED");

    const count = await redis.incr("test:rate-limit");
    console.log("INCR:", count);

    await redis.del("test:connection", "test:rate-limit");
  } catch (error) {
    console.error("Redis test FAILED:", error);
    process.exitCode = 1;
  } finally {
    redis.disconnect();
  }
}

main().catch(console.error);
