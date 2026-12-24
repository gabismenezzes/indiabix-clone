import "server-only";
import { Redis } from "@upstash/redis";
import mongoose, { Schema, models, model } from "mongoose";
import { defaultCategories, type LearningCategory } from "./categories";

const CACHE_KEY = "indiabix:home-categories:v1";
const CACHE_SECONDS = 300;

const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      })
    : null;

const categorySchema = new Schema<LearningCategory>(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    items: { type: [String], default: [] },
    icon: { type: String, required: true },
  },
  { timestamps: true },
);

const CategoryModel = models.Category ?? model("Category", categorySchema);

declare global {
  // Keep the connection promise alive across hot reloads in development.
  var mongoConnection: Promise<typeof mongoose> | undefined;
}

async function getMongoCategories(): Promise<LearningCategory[] | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  try {
    globalThis.mongoConnection ??= mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    await globalThis.mongoConnection;
    const categories = await CategoryModel.find({}, { _id: 0, slug: 1, title: 1, items: 1, icon: 1 })
      .sort({ title: 1 })
      .lean();
    return categories.length ? (categories as LearningCategory[]) : null;
  } catch (error) {
    console.error("Could not load categories from MongoDB; using defaults.", error);
    globalThis.mongoConnection = undefined;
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