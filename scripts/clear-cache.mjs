import { Redis } from "@upstash/redis";

const url = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;

if (!url || !token) {
  console.log("Redis is not configured; no cache entries to clear.");
  process.exit(0);
}

const redis = new Redis({ url, token });
const keys = [
  "indiabix:home-categories:v1",
  "indiabix:home-categories:v2",
  "indiabix:home-categories:v3",
];

await redis.del(...keys);
console.log(`Cleared ${keys.length} category cache keys.`);
