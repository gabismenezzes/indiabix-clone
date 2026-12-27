import { NextResponse } from "next/server";
import { createSession, isValidUsername, normalizeUsername, verifyPassword } from "../../../../lib/auth";
import { randomBytes } from "node:crypto";
import { connectMongo } from "../../../../lib/db/mongodb";
import { User } from "../../../../lib/db/models";
import { readJsonObject } from "../../../../lib/request";

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const username = typeof body.username === "string" ? normalizeUsername(body.username) : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!isValidUsername(username) || password.length < 1 || password.length > 128) {
    return NextResponse.json({ error: "Enter your username and password." }, { status: 400 });
  }

  try {
    if (!(await connectMongo())) {
      return NextResponse.json({ error: "Authentication requires a configured MongoDB database." }, { status: 503 });
    }

    const user = await User.findOne({ username }).select("+passwordHash").exec();
    const candidateHash =
      user?.passwordHash ?? `${randomBytes(16).toString("hex")}:${"0".repeat(128)}`;
    const passwordMatches = await verifyPassword(password, candidateHash);
    if (!user || !passwordMatches) {
      return NextResponse.json({ error: "Incorrect username or password." }, { status: 401 });
    }

    await createSession(String(user._id));
    return NextResponse.json({ user: { username: user.username, displayName: user.displayName } });
  } catch (error) {
    console.error("Could not sign in:", error);
    return NextResponse.json({ error: "Could not sign in. Please try again." }, { status: 500 });
  }
}
