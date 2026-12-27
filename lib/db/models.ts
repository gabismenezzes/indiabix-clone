import "server-only";
import { Schema, model, models, type InferSchemaType } from "mongoose";

const categorySchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true, minlength: 2, maxlength: 80 },
    title: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 300 },
    icon: { type: String, required: true, trim: true, enum: ["gauge", "check", "calendar", "people", "settings", "code", "chart", "brain", "briefcase"] },
  },
  { timestamps: true, collection: "categories", toJSON: { virtuals: true }, toObject: { virtuals: true } },
);

categorySchema.index({ title: 1 });
categorySchema.virtual("topics", { ref: "Topic", localField: "_id", foreignField: "category" });

const topicSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true, minlength: 2, maxlength: 100 },
    title: { type: String, required: true, trim: true, minlength: 2, maxlength: 160 },
    description: { type: String, required: true, trim: true, maxlength: 500 },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true, index: true },
    sections: {
      type: [{ slug: { type: String, required: true }, title: { type: String, required: true } }],
      default: [{ slug: "general", title: "General" }],
      validate: (value: { slug: string; title: string }[]) => Array.isArray(value) && value.length <= 20,
    },
  },
  { timestamps: true, collection: "topics", toJSON: { virtuals: true }, toObject: { virtuals: true } },
);

topicSchema.index({ category: 1, title: 1 });
topicSchema.virtual("questions", { ref: "Question", localField: "_id", foreignField: "topic" });

const optionSchema = new Schema(
  {
    text: { type: String, required: true, trim: true, minlength: 1, maxlength: 500 },
    isCorrect: { type: Boolean, required: true, default: false },
  },
  { _id: false },
);

const questionSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true, minlength: 2, maxlength: 140 },
    topic: { type: Schema.Types.ObjectId, ref: "Topic", required: true, index: true },
    section: { type: String, required: true, default: "general", trim: true, lowercase: true, maxlength: 100 },
    prompt: { type: String, required: true, trim: true, minlength: 10, maxlength: 1000 },
    options: {
      type: [optionSchema],
      required: true,
      validate: {
        validator(value: { text: string; isCorrect: boolean }[]) {
          return Array.isArray(value) && value.length >= 2 && value.length <= 6 && new Set(value.map((item) => item.text)).size === value.length && value.filter((item) => item.isCorrect).length === 1;
        },
        message: "A question must contain 2-6 unique options and exactly one correct answer.",
      },
    },
    answer: { type: String, required: true, trim: true, maxlength: 500 },
    explanation: { type: String, required: true, trim: true, minlength: 10, maxlength: 2000 },
    difficulty: { type: String, enum: ["easy", "medium", "hard"], required: true, default: "medium" },
  },
  { timestamps: true, collection: "questions" },
);

questionSchema.index({ topic: 1, difficulty: 1, createdAt: -1 });
questionSchema.index({ topic: 1, slug: 1 });
questionSchema.index({ topic: 1, section: 1, difficulty: 1, createdAt: -1 });

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      minlength: 3,
      maxlength: 24,
      match: /^[a-z0-9_]+$/,
    },
    displayName: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    passwordHash: { type: String, required: true, select: false },
    email: { type: String, default: "", trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, default: "", trim: true, maxlength: 30 },
    gender: { type: String, default: "", trim: true, maxlength: 40 },
    birthDate: { type: String, default: "", trim: true, maxlength: 10 },
    city: { type: String, default: "", trim: true, maxlength: 100 },
    country: { type: String, default: "", trim: true, maxlength: 100 },
    bio: { type: String, default: "", trim: true, maxlength: 500 },
    role: { type: String, default: "student", enum: ["student"] },
  },
  { timestamps: true, collection: "users" },
);

const sessionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true, collection: "sessions" },
);
sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const attemptSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    questionSlug: { type: String, required: true, trim: true, lowercase: true },
    topicSlug: { type: String, required: true, trim: true, lowercase: true },
    selectedOption: { type: Number, required: true, min: 0 },
    isCorrect: { type: Boolean, required: true },
  },
  { timestamps: true, collection: "questionAttempts" },
);
attemptSchema.index({ userId: 1, createdAt: -1 });
attemptSchema.index({ userId: 1, topicSlug: 1 });

const favoriteSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    questionSlug: { type: String, required: true, trim: true, lowercase: true },
    topicSlug: { type: String, required: true, trim: true, lowercase: true },
  },
  { timestamps: true, collection: "favorites" },
);
favoriteSchema.index({ userId: 1, questionSlug: 1 }, { unique: true });

export type CategoryDocument = InferSchemaType<typeof categorySchema>;
export type TopicDocument = InferSchemaType<typeof topicSchema>;
export type QuestionDocument = InferSchemaType<typeof questionSchema>;

export const Category = models.Category ?? model("Category", categorySchema);
export const Topic = models.Topic ?? model("Topic", topicSchema);
export const Question = models.Question ?? model("Question", questionSchema);
export const User = models.User ?? model("User", userSchema);
export const Session = models.Session ?? model("Session", sessionSchema);
export const QuestionAttempt = models.QuestionAttempt ?? model("QuestionAttempt", attemptSchema);
export const Favorite = models.Favorite ?? model("Favorite", favoriteSchema);
