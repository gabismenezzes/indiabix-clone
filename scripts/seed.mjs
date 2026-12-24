import mongoosePackage from "mongoose";
const { Schema, model, models } = mongoosePackage;
import { Redis } from "@upstash/redis";
import { categorySeeds, topicSeeds, questionSeeds } from "./seed-data.mjs";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Missing MONGODB_URI. Copy .env.example to .env and add a MongoDB connection string.");
  process.exit(1);
}

const categorySchema = new Schema({
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true, minlength: 2, maxlength: 80 },
  title: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
  description: { type: String, required: true, trim: true, maxlength: 300 },
  icon: { type: String, required: true, enum: ["gauge", "check", "calendar", "people", "settings", "code", "chart", "brain", "briefcase"] },
}, { timestamps: true, collection: "categories" });
categorySchema.index({ title: 1 });

const topicSchema = new Schema({
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true, minlength: 2, maxlength: 100 },
  title: { type: String, required: true, trim: true, minlength: 2, maxlength: 160 },
  description: { type: String, required: true, trim: true, maxlength: 500 },
  category: { type: Schema.Types.ObjectId, ref: "Category", required: true, index: true },
}, { timestamps: true, collection: "topics" });
topicSchema.index({ category: 1, title: 1 });

const optionSchema = new Schema({
  text: { type: String, required: true, trim: true, minlength: 1, maxlength: 500 },
  isCorrect: { type: Boolean, required: true, default: false },
}, { _id: false });

const questionSchema = new Schema({
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true, minlength: 2, maxlength: 140 },
  topic: { type: Schema.Types.ObjectId, ref: "Topic", required: true, index: true },
  prompt: { type: String, required: true, trim: true, minlength: 10, maxlength: 1000 },
  options: {
    type: [optionSchema],
    required: true,
    validate: (value) => Array.isArray(value) && value.length >= 2 && value.length <= 6 && new Set(value.map((item) => item.text)).size === value.length && value.filter((item) => item.isCorrect).length === 1,
  },
  answer: { type: String, required: true, trim: true, maxlength: 500 },
  explanation: { type: String, required: true, trim: true, minlength: 10, maxlength: 2000 },
  difficulty: { type: String, enum: ["easy", "medium", "hard"], required: true, default: "medium" },
}, { timestamps: true, collection: "questions" });
questionSchema.index({ topic: 1, difficulty: 1, createdAt: -1 });
questionSchema.index({ topic: 1, slug: 1 });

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

async function ensureCollectionValidation() {
  const db = mongoosePackage.connection.db;
  if (!db) throw new Error("MongoDB connection is not ready.");

  const validators = {
    categories: {
      $jsonSchema: {
        bsonType: "object",
        required: ["slug", "title", "description", "icon"],
        properties: {
          slug: { bsonType: "string", minLength: 2, maxLength: 80 },
          title: { bsonType: "string", minLength: 2, maxLength: 120 },
          description: { bsonType: "string", maxLength: 300 },
          icon: { enum: ["gauge", "check", "calendar", "people", "settings", "code", "chart", "brain", "briefcase"] },
        },
      },
    },
    topics: {
      $jsonSchema: {
        bsonType: "object",
        required: ["slug", "title", "description", "category"],
        properties: {
          slug: { bsonType: "string", minLength: 2, maxLength: 100 },
          title: { bsonType: "string", minLength: 2, maxLength: 160 },
          description: { bsonType: "string", maxLength: 500 },
          category: { bsonType: "objectId" },
        },
      },
    },
    questions: {
      $jsonSchema: {
        bsonType: "object",
        required: ["slug", "topic", "prompt", "options", "answer", "explanation", "difficulty"],
        properties: {
          slug: { bsonType: "string", minLength: 2, maxLength: 140 },
          topic: { bsonType: "objectId" },
          prompt: { bsonType: "string", minLength: 10, maxLength: 1000 },
          options: {
            bsonType: "array", minItems: 2, maxItems: 6,
            items: {
              bsonType: "object",
              required: ["text", "isCorrect"],
              properties: {
                text: { bsonType: "string", minLength: 1, maxLength: 500 },
                isCorrect: { bsonType: "bool" },
              },
            },
          },
          answer: { bsonType: "string", minLength: 1, maxLength: 500 },
          explanation: { bsonType: "string", minLength: 10, maxLength: 2000 },
          difficulty: { enum: ["easy", "medium", "hard"] },
        },
      },
    },
  };

  for (const [collection, validator] of Object.entries(validators)) {
    const exists = await db.listCollections({ name: collection }).hasNext();
    if (!exists) await db.createCollection(collection);
    await db.command({ collMod: collection, validator, validationLevel: "strict", validationAction: "error" });
  }
}

async function clearCategoryCache() {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!redisUrl || !redisToken || redisUrl.includes("<") || redisToken.includes("<")) return;

  try {
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });
    await redis.del("indiabix:home-categories:v1");
    await redis.del("indiabix:home-categories:v2");
  } catch (error) {
    console.warn("Could not clear the Upstash category cache:", error.message);
  }
}

try {
  await mongoosePackage.connect(uri, {
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 30000,
    maxPoolSize: 50,
    minPoolSize: 5,
    maxIdleTimeMS: 300000,
  });
  await Promise.all([Category.syncIndexes(), Topic.syncIndexes(), Question.syncIndexes()]);
  await ensureCollectionValidation();

  const categoryMap = new Map();
  for (const seed of categorySeeds) {
    const category = await Category.findOneAndUpdate(
      { slug: seed.slug },
      { $set: { slug: seed.slug, title: seed.title, description: seed.description, icon: seed.icon } },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true, runValidators: true },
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
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true, runValidators: true },
    );
    topicMap.set(seed.slug, topic);
  }

  let questionCount = 0;
  for (const topicSeed of questionSeeds) {
    const topic = topicMap.get(topicSeed.topicSlug);
    if (!topic) throw new Error(`Missing topic ${topicSeed.topicSlug} in question seed`);

    for (const [index, seed] of topicSeed.questions.entries()) {
      if (!seed.options.includes(seed.answer)) throw new Error(`Answer mismatch for question: ${seed.prompt}`);

      const questionSlug = `${topicSeed.topicSlug}-${slugify(seed.prompt).slice(0, 70) || index + 1}`;
      const optionTexts = [...seed.options];
      if (optionTexts.length < 5 && !optionTexts.includes("None of these")) optionTexts.push("None of these");
      await Question.findOneAndUpdate(
        { slug: questionSlug },
        {
          $set: {
            topic: topic._id,
            prompt: seed.prompt,
            options: optionTexts.map((text) => ({ text, isCorrect: text === seed.answer })),
            answer: seed.answer,
            explanation: seed.explanation,
            difficulty: seed.difficulty ?? "medium",
          },
        },
        { upsert: true, returnDocument: "after", setDefaultsOnInsert: true, runValidators: true },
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
  await mongoosePackage.disconnect();
}
