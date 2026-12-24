import "server-only";
import { Redis } from "@upstash/redis";
import { connectMongo } from "./db/mongodb";
import { Category } from "./db/models";
import { defaultCategories, type LearningCategory } from "./categories";

const CACHE_KEY = "indiabix:home-categories:v2";
const CACHE_SECONDS = 300;

const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
const redisConfigured = Boolean(redisUrl && redisToken && !redisUrl.includes("<") && !redisToken.includes("<"));

const redis = redisConfigured
  ? new Redis({ url: redisUrl!, token: redisToken! })
  : null;

async function getMongoCategories(): Promise<LearningCategory[] | null> {
  if (!process.env.MONGODB_URI) return null;

  try {
    await connectMongo();
    const categories = await Category.aggregate<LearningCategory>([
      { $sort: { title: 1 } },
      {
        $lookup: {
          from: "topics",
          localField: "_id",
          foreignField: "category",
          as: "topicDocs",
          pipeline: [{ $sort: { title: 1 } }, { $project: { _id: 0, title: 1 } }],
        },
      },
      {
        $project: {
          _id: 0,
          slug: 1,
          title: 1,
          icon: 1,
          items: { $map: { input: "$topicDocs", as: "topic", in: "$$topic.title" } },
        },
      },
    ]).option({ maxTimeMS: 3000, allowDiskUse: false });

    return categories.length ? categories : null;
  } catch (error) {
    console.error("Could not load categories from MongoDB; using defaults.", error);
    return null;
  }
}

export async function getHomeCategories(): Promise<LearningCategory[]> {
  if (redis) {
    try {
      const cached = await redis.get<LearningCategory[]>(CACHE_KEY);
      if (cached?.length) return cached;
    } catch (error) {
      console.error("Could not read the category cache.", error);
    }
  }

  const categories = (await getMongoCategories()) ?? defaultCategories;

  if (redis) {
    try {
      await redis.set(CACHE_KEY, categories, { ex: CACHE_SECONDS });
    } catch (error) {
      console.error("Could not update the category cache.", error);
    }
  }

  return categories;
}