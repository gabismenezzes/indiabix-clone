import { connection } from "next/server";
import { notFound } from "next/navigation";
import { getTopicBySlug, getQuestionsByTopic } from "../../../lib/db/queries";
import ExerciseExperience from "./exercise-experience";
import { isMongoConfigured } from "../../../lib/db/mongodb";

export const instant = false;

export default async function ExercisePage({
  params,
}: {
  params: Promise<{ topicSlug: string }>;
}) {
  await connection();
  const { topicSlug } = await params;

  if (!isMongoConfigured()) {
    return (
      <ExerciseExperience
        topicTitle={topicSlug.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())}
        topicDescription="Configure MongoDB to load topics and exercises from the database."
        databaseError="MONGODB_URI is not configured"
        questions={[]}
      />
    );
  }

  let topic;
  let questions;
  try {
    topic = await getTopicBySlug(topicSlug);
    if (!topic) notFound();
    questions = await getQuestionsByTopic(topicSlug, { limit: 100 });
  } catch (error) {
    console.error("Could not load exercise data from MongoDB:", error);
    return (
      <ExerciseExperience
        topicTitle={topicSlug.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())}
        topicDescription="The exercise database could not be reached."
        databaseError="Database connection failed"
        questions={[]}
      />
    );
  }

  return (
    <ExerciseExperience
      topicTitle={topic.title}
      topicDescription={topic.description}
      questions={questions.map((question) => ({
        slug: question.slug,
        prompt: question.prompt,
        options: question.options,
        answer: question.answer,
        explanation: question.explanation,
        difficulty: question.difficulty,
      }))}
    />
  );
}
