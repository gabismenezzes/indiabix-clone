import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../../lib/auth";
import { connectMongo } from "../../../../lib/db/mongodb";
import { Question, QuestionAttempt, Topic } from "../../../../lib/db/models";
import { readJsonObject } from "../../../../lib/request";

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (
    !body ||
    typeof body.questionSlug !== "string" ||
    typeof body.optionIndex !== "number" ||
    !Number.isInteger(body.optionIndex)
  ) {
    return NextResponse.json({ error: "A question and selected option are required." }, { status: 400 });
  }

  const questionSlug = body.questionSlug.trim().toLowerCase();
  const optionIndex = body.optionIndex;
  if (!/^[a-z0-9-]{2,140}$/.test(questionSlug) || optionIndex < 0 || optionIndex > 5) {
    return NextResponse.json({ error: "Invalid answer." }, { status: 400 });
  }

  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Sign in to save your practice progress." }, { status: 401 });
    if (!(await connectMongo())) {
      return NextResponse.json({ error: "Progress storage requires a configured MongoDB database." }, { status: 503 });
    }

    const question = await Question.findOne({ slug: questionSlug }).select("options topic").lean().exec();
    if (!question || optionIndex >= question.options.length) {
      return NextResponse.json({ error: "Question or answer option not found." }, { status: 404 });
    }
    const topic = await Topic.findById(question.topic).select("slug").lean().exec();
    if (!topic) return NextResponse.json({ error: "Question topic not found." }, { status: 404 });

    await QuestionAttempt.create({
      userId: user.id,
      questionSlug,
      topicSlug: topic.slug,
      selectedOption: optionIndex,
      isCorrect: question.options[optionIndex].isCorrect,
    });

    return NextResponse.json({ saved: true });
  } catch (error) {
    console.error("Could not save the practice answer:", error);
    return NextResponse.json({ error: "Could not save your answer. Please try again." }, { status: 500 });
  }
}
