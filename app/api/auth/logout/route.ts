import { NextResponse } from "next/server";
import { destroySession } from "../../../../lib/auth";

export async function POST() {
  try {
    await destroySession();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Could not end the session:", error);
    return NextResponse.json({ error: "Could not end the session. Please try again." }, { status: 503 });
  }
}
