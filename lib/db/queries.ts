import "server-only";
import { connectMongo } from "./mongodb";
import { Category, Topic, Question } from "./models";

export async function getTopicBySlug(topicSlug: string) {
  const connection = await connectMongo();
  if (!connection) return null;
  return Topic.findOne(
    { slug: topicSlug },
    { _id: 0, slug: 1, title: 1, description: 1, sections: 1 },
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
  options: { difficulty?: "easy" | "medium" | "hard"; sections?: string[]; limit?: number } = {},
) {
  const connection = await connectMongo();
  if (!connection) return [];
  const topic = await Topic.findOne({ slug: topicSlug }, { _id: 1 }).lean();
  if (!topic) return [];

  const filter = {
    topic: topic._id,
    ...(options.difficulty ? { difficulty: options.difficulty } : {}),
    ...(options.sections && options.sections.length ? { section: { $in: options.sections } } : {}),
  };

  return Question.find(filter, {
    _id: 0,
    slug: 1,
    prompt: 1,
    options: 1,
    answer: 1,
    explanation: 1,
    difficulty: 1,
    section: 1,
  })
    .sort({ createdAt: -1 })
    .limit(Math.min(options.limit ?? 20, 100))
    .lean()
    .exec();
}
