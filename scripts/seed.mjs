import mongoosePackage from "mongoose";
const { Schema, model, models } = mongoosePackage;
import { Redis } from "@upstash/redis";
import { categorySeeds, topicSeeds, questionSeeds, sectionSeeds } from "./seed-data.mjs";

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
  sections: { type: [{ slug: String, title: String }], default: [{ slug: "general", title: "General" }] },
}, { timestamps: true, collection: "topics" });
topicSchema.index({ category: 1, title: 1 });

const optionSchema = new Schema({
  text: { type: String, required: true, trim: true, minlength: 1, maxlength: 500 },
  isCorrect: { type: Boolean, required: true, default: false },
}, { _id: false });

const questionSchema = new Schema({
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true, minlength: 2, maxlength: 140 },
  topic: { type: Schema.Types.ObjectId, ref: "Topic", required: true, index: true },
  section: { type: String, required: true, default: "general", trim: true, lowercase: true },
  prompt: { type: String, required: true, trim: true, minlength: 10, maxlength: 1000 },
  options: {
    type: [optionSchema],
    required: true,
    validate: (value) => Array.isArray(value) && value.length >= 2 && value.length <= 6 && new Set(value.map((item) => item.text)).size === value.length && value.filter((item) => item.isCorrect).length === 1,
  },
  answer: { type: String, required: true, trim: true, maxlength: 500 },
  explanation: { type: String, required: true, trim: true, minlength: 10, maxlength: 2000 },
  difficulty: { type: String, enum: ["easy", "medium", "hard"], required: true, default: "medium" },
  sections: { type: [{ slug: String, title: String }], default: [{ slug: "general", title: "General" }] },
}, { timestamps: true, collection: "questions" });
questionSchema.index({ topic: 1, difficulty: 1, createdAt: -1 });
questionSchema.index({ topic: 1, slug: 1 });
questionSchema.index({ topic: 1, section: 1, difficulty: 1, createdAt: -1 });

const sectionSchema = new Schema({
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true, minlength: 2, maxlength: 100 },
  title: { type: String, required: true, trim: true, minlength: 2, maxlength: 160 },
  description: { type: String, required: true, trim: true, maxlength: 500 },
  topic: { type: Schema.Types.ObjectId, ref: "Topic", required: true, index: true },
}, { timestamps: true, collection: "sections" });
sectionSchema.index({ topic: 1, title: 1 });

const Category = models.Category ?? model("Category", categorySchema);
const Topic = models.Topic ?? model("Topic", topicSchema);
const Question = models.Question ?? model("Question", questionSchema);
const Section = models.Section ?? model("Section", sectionSchema);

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
    sections: {
      $jsonSchema: {
        bsonType: "object",
        required: ["slug", "title", "description", "topic"],
        properties: {
          slug: { bsonType: "string", minLength: 2, maxLength: 100 },
          title: { bsonType: "string", minLength: 2, maxLength: 160 },
          description: { bsonType: "string", maxLength: 500 },
          topic: { bsonType: "objectId" },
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
  await Promise.all([Category.syncIndexes(), Topic.syncIndexes(), Question.syncIndexes(), Section.syncIndexes()]);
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
      { $set: {
        slug: seed.slug,
        title: seed.title,
        description: seed.description,
        category: category._id,
        sections: (sectionSeeds[seed.slug] ?? sectionSeeds.general).map((title) => ({ slug: slugify(title), title })),
      } },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true, runValidators: true },
    );
    topicMap.set(seed.slug, topic);
  }

  let questionCount = 0;
  for (const topicSeed of topicSeeds) {
    const topic = topicMap.get(topicSeed.slug);
    if (!topic) throw new Error(`Missing topic ${topicSeed.slug}`);

    const source = questionSeeds.find((item) => item.topicSlug === topicSeed.slug);
    const existing = source?.questions?.slice(0, 5) ?? [];

    const sections = sectionSeeds[topicSeed.slug] ?? sectionSeeds.general;
    const normalized = [...existing];

    const supplementalPrompts = [
      `What is the main purpose of studying ${topicSeed.title}?`,
      `Which skill is most improved by practicing ${topicSeed.title}?`,
      `Which is the most reliable first step when solving a ${topicSeed.title} problem?`,
      `How should a learner best apply ${topicSeed.title} in practice?`,
      `Which practice most effectively checks understanding of ${topicSeed.title}?`,
    ];
    const supplementalAnswers = [
      "Understand the core concepts and apply them correctly",
      "Analytical reasoning and problem solving",
      "Identify the given information and the required result",
      "Use definitions, formulas, and worked examples consistently",
      "Explain the method and verify the final result",
    ];

    while (normalized.length < 5) {
      const index = normalized.length;
      normalized.push({
        prompt: supplementalPrompts[index],
        options: [
          "Memorise names without understanding",
          "Ignore definitions and skip explanations",
          "Avoid checking the answer",
          "Rush without identifying assumptions",
          supplementalAnswers[index],
        ],
        answer: supplementalAnswers[index],
        explanation: `${supplementalAnswers[index]} is the strongest and most useful approach for ${topicSeed.title}.`,
        section: sections[index % sections.length],
        difficulty: "medium",
      });
    }

    const allowedSlugs = [];
    for (const [index, seed] of normalized.entries()) {
      if (!seed.options.includes(seed.answer)) throw new Error(`Answer mismatch for question: ${seed.prompt}`);

      const questionSlug = `${topicSeed.slug}-${slugify(seed.prompt).slice(0, 70) || index + 1}`;
      allowedSlugs.push(questionSlug);

      const sectionTitle = seed.section ?? sections[index % sections.length];
      const optionTexts = [...seed.options];
      if (optionTexts.length < 5 && !optionTexts.includes("None of these")) optionTexts.push("None of these");

      await Question.findOneAndUpdate(
        { slug: questionSlug },
        {
          $set: {
            topic: topic._id,
            section: slugify(sectionTitle),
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

    await Question.deleteMany({ topic: topic._id, slug: { $nin: allowedSlugs } });
  }

  await clearCategoryCache();

  const counts = await Promise.all([
    Category.countDocuments({ slug: { $in: categorySeeds.map((item) => item.slug) } }),
    Topic.countDocuments({ slug: { $in: topicSeeds.map((item) => item.slug) } }),
    Question.countDocuments({ topic: { $in: [...topicMap.values()].map((topic) => topic._id) } }),
  ]);

  const topicIds = [...topicMap.values()].map((topic) => topic._id);
  const topicCounts = await Promise.all(
    [...topicMap.values()].map(async (topic) => ({
      slug: topic.slug,
      count: await Question.countDocuments({ topic: topic._id }),
    })),
  );
  const invalidTopics = topicCounts.filter((topic) => topic.count !== 5);
  if (invalidTopics.length) {
    throw new Error(`Repeatability check failed: topics not at exactly five questions: ${invalidTopics.map((topic) => `${topic.slug}=${topic.count}`).join(", ")}`);
  }

  const duplicates = await Question.aggregate([
    { $match: { topic: { $in: topicIds } } },
    { $group: { _id: "$slug", count: { $sum: 1 } } },
    { $match: { count: { $gt: 1 } } },
  ]);
  if (duplicates.length) {
    throw new Error(`Repeatability check failed: duplicate question slugs: ${duplicates.map((item) => item._id).join(", ")}`);
  }

  console.log(`Seed complete: ${counts[0]} categories, ${counts[1]} topics, ${counts[2]} questions (${questionCount} upserts). Repeatability check passed: 5 questions per topic, no duplicate slugs.`);
} catch (error) {
  console.error("Database seeding failed:", error);
  process.exitCode = 1;
} finally {
  await mongoosePackage.disconnect();
}
