import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../lib/auth";
import { connectMongo } from "../../../lib/db/mongodb";
import { Favorite, Question, Topic } from "../../../lib/db/models";
import { readJsonObject } from "../../../lib/request";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Sign in to view saved questions." }, { status: 401 });
    if (!(await connectMongo())) {
      return NextResponse.json({ error: "Favorites require a configured MongoDB database." }, { status: 503 });
    }

    const favorites = await Favorite.find({ userId: user.id }).select("questionSlug -_id").lean().exec();
    return NextResponse.json({ favorites: favorites.map((favorite) => favorite.questionSlug) });
  } catch (error) {
    console.error("Could not load saved questions:", error);
    return NextResponse.json({ error: "Could not load saved questions." }, { status: 503 });
  }
}

export async function PUT(request: Request) {
  const body = await readJsonObject(request);
  if (
    !body ||
    typeof body.questionSlug !== "string" ||
    typeof body.favorite !== "boolean" ||
    !/^[a-z0-9-]{2,140}$/i.test(body.questionSlug)
  ) {
    return NextResponse.json({ error: "A valid question and favorite state are required." }, { status: 400 });
  }

  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Sign in to save questions." }, { status: 401 });
    if (!(await connectMongo())) {
      return NextResponse.json({ error: "Favorites require a configured MongoDB database." }, { status: 503 });
    }

    const questionSlug = body.questionSlug.toLowerCase();
    if (body.favorite) {
      const question = await Question.findOne({ slug: questionSlug }).select("topic").lean().exec();
      if (!question) return NextResponse.json({ error: "Question not found." }, { status: 404 });
      const topic = await Topic.findById(question.topic).select("slug").lean().exec();
      if (!topic) return NextResponse.json({ error: "Question topic not found." }, { status: 404 });
      await Favorite.updateOne(
        { userId: user.id, questionSlug },
        { $setOnInsert: { userId: user.id, questionSlug, topicSlug: topic.slug } },
        { upsert: true },
      ).exec();
    } else {
      await Favorite.deleteOne({ userId: user.id, questionSlug }).exec();
    }

    return NextResponse.json({ favorite: body.favorite });
  } catch (error) {
    if (
      body.favorite &&
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return NextResponse.json({ favorite: true });
    }
    console.error("Could not update saved questions:", error);
    return NextResponse.json({ error: "Could not update saved questions." }, { status: 500 });
  }
}
