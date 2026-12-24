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

export type CategoryDocument = InferSchemaType<typeof categorySchema>;
export type TopicDocument = InferSchemaType<typeof topicSchema>;
export type QuestionDocument = InferSchemaType<typeof questionSchema>;

export const Category = models.Category ?? model("Category", categorySchema);
export const Topic = models.Topic ?? model("Topic", topicSchema);
export const Question = models.Question ?? model("Question", questionSchema);
