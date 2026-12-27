import { NextResponse } from "next/server";
import { getCurrentUser, hashPassword, verifyPassword } from "../../../../lib/auth";
import { connectMongo } from "../../../../lib/db/mongodb";
import { User } from "../../../../lib/db/models";
import { readJsonObject } from "../../../../lib/request";

export async function PATCH(request: Request) {
  const body = await readJsonObject(request);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
  const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";
  if (currentPassword.length < 1 || newPassword.length < 8 || newPassword.length > 128) {
    return NextResponse.json({ error: "Enter your current password and a new password of 8–128 characters." }, { status: 400 });
  }

  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) return NextResponse.json({ error: "Sign in to change your password." }, { status: 401 });
    if (!(await connectMongo())) {
      return NextResponse.json({ error: "Password storage requires a configured MongoDB database." }, { status: 503 });
    }

    const user = await User.findById(currentUser.id).select("+passwordHash").exec();
    if (!user || !(await verifyPassword(currentPassword, user.passwordHash))) {
      return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
    }

    user.passwordHash = await hashPassword(newPassword);
    await user.save();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Could not change password:", error);
    return NextResponse.json({ error: "Could not change your password. Please try again." }, { status: 500 });
  }
}
