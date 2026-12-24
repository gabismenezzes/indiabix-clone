import "server-only";
import { connectMongo } from "./mongodb";
import { Category, Topic, Question } from "./models";

export async function getTopicBySlug(topicSlug: string) {
  const connection = await connectMongo();
  if (!connection) return null;
  return Topic.findOne(
    { slug: topicSlug },
    { _id: 0, slug: 1, title: 1, description: 1 },
  ).lean().exec();
}

export async function getTopicsByCategory(categorySlug: string) {
  const connection = await connectMongo();
  if (!connection) return [];
  const category = await Category.findOne(
    { slug: categorySlug },
    { _id: 1 },
  ).lean();
  if (!category) return [];

  return Topic.find(
    { category: category._id },
    { _id: 0, slug: 1, title: 1, description: 1 },
  ).sort({ title: 1 }).lean().exec();
}

export async function getQuestionsByTopic(
  topicSlug: string,
  options: { difficulty?: "easy" | "medium" | "hard"; limit?: number } = {},
) {
  const connection = await connectMongo();
  if (!connection) return [];
  const topic = await Topic.findOne({ slug: topicSlug }, { _id: 1 }).lean();
  if (!topic) return [];

  const filter = options.difficulty
    ? { topic: topic._id, difficulty: options.difficulty }
    : { topic: topic._id };

  return Question.find(filter, {
    _id: 0,
    slug: 1,
    prompt: 1,
    options: 1,
    answer: 1,
    explanation: 1,
    difficulty: 1,
  })
    .sort({ createdAt: -1 })
    .limit(Math.min(options.limit ?? 20, 100))
    .lean()
    .exec();
}
