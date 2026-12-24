import "server-only";
import { connectMongo } from "./db/mongodb";
import { Category } from "./db/models";
import { defaultCategories, type LearningCategory } from "./categories";
import { CACHE_KEYS, getCached, setCached } from "./cache/redis-cache";

const CACHE_SECONDS = 300;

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
  const cached = await getCached<LearningCategory[]>(CACHE_KEYS.homeCategories);
  if (cached?.length) return cached;

  const categories = (await getMongoCategories()) ?? defaultCategories;

  await setCached(CACHE_KEYS.homeCategories, categories, CACHE_SECONDS);

  return categories;
}