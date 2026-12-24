import { connection } from "next/server";
import { notFound } from "next/navigation";
import { getTopicBySlug, getQuestionsByTopic } from "../../../lib/db/queries";
import ExerciseExperience from "./exercise-experience";

export const instant = false;

export default async function ExercisePage({
  params,
}: {
  params: Promise<{ topicSlug: string }>;
}) {
  await connection();
  const { topicSlug } = await params;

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
        databaseError={"Could not load data from the database."}
        sections={[]} questions={[]}      />
    );
  }

  return (
    <ExerciseExperience
      topicTitle={topic.title}
      sections={topic.sections?.length
        ? topic.sections.map((section: { slug: unknown; title: unknown }) => ({
            slug: String(section.slug),
            title: String(section.title),
          }))
        : [{ slug: "general", title: "General" }]}
      questions={questions.map((question: { slug: unknown; prompt: unknown; options: { text: unknown; isCorrect: unknown }[]; answer: unknown; explanation: unknown; difficulty: unknown; section: unknown }) => ({
        slug: String(question.slug),
        prompt: String(question.prompt),
        options: question.options.map((option: { text: unknown; isCorrect: unknown }) => ({
          text: String(option.text),
          isCorrect: Boolean(option.isCorrect),
        })),
        answer: String(question.answer),
        explanation: String(question.explanation),
        difficulty: String(question.difficulty),
        section: String(question.section),
      }))}
    />
  );
}
