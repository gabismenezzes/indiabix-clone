import mongoose, { Schema, model, models } from "mongoose";
import { Redis } from "@upstash/redis";
import { categorySeeds, topicSeeds, questionSeeds } from "./seed-data.mjs";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Missing MONGODB_URI. Copy .env.example to .env and add a MongoDB connection string.");
  process.exit(1);
}

const categorySchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    items: { type: [String], default: [] },
    icon: { type: String, required: true },
  },
  { timestamps: true, collection: "categories" },
);

const topicSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true, index: true },
  },
  { timestamps: true, collection: "topics" },
);

const questionSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    topic: { type: Schema.Types.ObjectId, ref: "Topic", required: true, index: true },
    prompt: { type: String, required: true, trim: true },
    options: {
      type: [{ text: { type: String, required: true }, isCorrect: { type: Boolean, required: true } }],
      required: true,
      validate: (value) => Array.isArray(value) && value.length >= 2 && value.filter((option) => option.isCorrect).length === 1,
    },
    answer: { type: String, required: true },
    explanation: { type: String, required: true },
    difficulty: { type: String, enum: ["easy", "medium", "hard"], default: "medium", index: true },
  },
  { timestamps: true, collection: "questions" },
);

const Category = models.Category ?? model("Category", categorySchema);
const Topic = models.Topic ?? model("Topic", topicSchema);
const Question = models.Question ?? model("Question", questionSchema);

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .replace(/-{2,}/g, "-");
}

async function clearCategoryCache() {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) return;
  try {
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });
    await redis.del("indiabix:home-categories:v1");
  } catch (error) {
    console.warn("Could not clear the Upstash category cache:", error.message);
  }
}

try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  await Promise.all([
    Category.syncIndexes(),
    Topic.syncIndexes(),
    Question.syncIndexes(),
  ]);

  const categoryMap = new Map();
  for (const seed of categorySeeds) {
    const topicTitles = topicSeeds.filter((topic) => topic.categorySlug === seed.slug).map((topic) => topic.title);
    const category = await Category.findOneAndUpdate(
      { slug: seed.slug },
      { $set: { ...seed, items: topicTitles } },
      { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true },
    );
    categoryMap.set(seed.slug, category);
  }

  const topicMap = new Map();
  for (const seed of topicSeeds) {
    const category = categoryMap.get(seed.categorySlug);
    if (!category) throw new Error(`Missing category ${seed.categorySlug} for topic ${seed.slug}`);

    const topic = await Topic.findOneAndUpdate(
      { slug: seed.slug },
      { $set: { slug: seed.slug, title: seed.title, description: seed.description, category: category._id } },
      { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true },
    );
    topicMap.set(seed.slug, topic);
  }

  let questionCount = 0;
  for (const topicSeed of questionSeeds) {
    const topic = topicMap.get(topicSeed.topicSlug);
    if (!topic) throw new Error(`Missing topic ${topicSeed.topicSlug} in question seed`);

    for (const [index, seed] of topicSeed.questions.entries()) {
      if (!seed.options.includes(seed.answer)) {
        throw new Error(`Answer mismatch for question: ${seed.prompt}`);
      }

      const questionSlug = `${topicSeed.topicSlug}-${slugify(seed.prompt).slice(0, 70) || index + 1}`;
      await Question.findOneAndUpdate(
        { slug: questionSlug },
        {
          $set: {
            topic: topic._id,
            prompt: seed.prompt,
            options: seed.options.map((text) => ({ text, isCorrect: text === seed.answer })),
            answer: seed.answer,
            explanation: seed.explanation,
            difficulty: seed.difficulty ?? "medium",
          },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true },
      );
      questionCount += 1;
    }
  }

  await clearCategoryCache();

  const counts = await Promise.all([
    Category.countDocuments({ slug: { $in: categorySeeds.map((item) => item.slug) } }),
    Topic.countDocuments({ slug: { $in: topicSeeds.map((item) => item.slug) } }),
    Question.countDocuments({ topic: { $in: [...topicMap.values()].map((topic) => topic._id) } }),
  ]);

  console.log(`Seed complete: ${counts[0]} categories, ${counts[1]} topics, ${counts[2]} questions (${questionCount} upserts).`);
} catch (error) {
  console.error("Database seeding failed:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
