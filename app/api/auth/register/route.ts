import { NextResponse } from "next/server";
import { createSession, hashPassword, isValidUsername, normalizeUsername } from "../../../../lib/auth";
import { connectMongo } from "../../../../lib/db/mongodb";
import { User } from "../../../../lib/db/models";
import { readJsonObject } from "../../../../lib/request";

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const username = typeof body.username === "string" ? normalizeUsername(body.username) : "";
  const displayName = typeof body.displayName === "string" ? body.displayName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!isValidUsername(username)) {
    return NextResponse.json(
      { error: "Username must be 3–24 characters using letters, numbers, and underscores." },
      { status: 400 },
    );
  }
  if (displayName.length < 2 || displayName.length > 80) {
    return NextResponse.json({ error: "Enter a name between 2 and 80 characters." }, { status: 400 });
  }
  if (email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (password.length < 8 || password.length > 128) {
    return NextResponse.json({ error: "Password must be between 8 and 128 characters." }, { status: 400 });
  }

  try {
    if (!(await connectMongo())) {
      return NextResponse.json({ error: "Authentication requires a configured MongoDB database." }, { status: 503 });
    }

    const passwordHash = await hashPassword(password);
    const user = await User.create({ username, displayName, email, passwordHash });
    await createSession(String(user._id));

    return NextResponse.json(
      { user: { username: user.username, displayName: user.displayName } },
      { status: 201 },
    );
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
      return NextResponse.json({ error: "That username is already in use." }, { status: 409 });
    }
    console.error("Could not create account:", error);
    return NextResponse.json({ error: "Could not create your account. Please try again." }, { status: 500 });
  }
}
