import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../../lib/auth";

export async function GET() {
  try {
    const user = await getCurrentUser();
    return NextResponse.json({
      user: user ? { id: user.id, username: user.username } : null,
    });
  } catch (error) {
    console.error("Could not read the current account:", error);
    return NextResponse.json({ error: "Could not load your account." }, { status: 503 });
  }
}
