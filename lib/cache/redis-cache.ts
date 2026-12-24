import "server-only";
import { Redis } from "@upstash/redis";

export const CACHE_KEYS = {
  homeCategories: "indiabix:home-categories:v3",
  legacyHomeCategories: [
    "indiabix:home-categories:v1",
    "indiabix:home-categories:v2",
  ],
} as const;

const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      })
    : null;

export function isCacheEnabled(): boolean {
  return redis !== null;
}

export async function getCached<T>(key: string): Promise<T | null> {
  if (!redis) return null;
  try {
    return await redis.get<T>(key);
  } catch (error) {
    console.error(`Redis read failed for ${key}; continuing without cache.`, error);
    return null;
  }
}

export async function setCached<T>(key: string, value: T, ttlSeconds: number): Promise<void> {
  if (!redis) return;
  try {
    const jitterSeconds = Math.floor(Math.random() * 15);
    await redis.set(key, value, { ex: ttlSeconds + jitterSeconds, nx: false });
  } catch (error) {
    console.error(`Redis write failed for ${key}; continuing without cache.`, error);
  }
}

export async function invalidateCache(...keys: string[]): Promise<void> {
  if (!redis) return;
  const uniqueKeys = [...new Set(keys)].filter(Boolean);
  if (!uniqueKeys.length) return;

  try {
    await redis.del(...uniqueKeys);
  } catch (error) {
    console.error(`Redis invalidation failed for ${uniqueKeys.join(", ")}.`, error);
  }
}

export async function invalidateHomeCategories(): Promise<void> {
  await invalidateCache(CACHE_KEYS.homeCategories, ...CACHE_KEYS.legacyHomeCategories);
}
