import { NextResponse } from "next/server";
import { getCurrentUser, isValidUsername, normalizeUsername } from "../../../lib/auth";
import { connectMongo } from "../../../lib/db/mongodb";
import { User } from "../../../lib/db/models";
import { readJsonObject } from "../../../lib/request";

const profileFields = [
  "username",
  "displayName",
  "email",
  "phone",
  "gender",
  "birthDate",
  "city",
  "country",
  "bio",
] as const;

export async function PATCH(request: Request) {
  const body = await readJsonObject(request);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) return NextResponse.json({ error: "Sign in to edit your profile." }, { status: 401 });
    if (!(await connectMongo())) {
      return NextResponse.json({ error: "Profile storage requires a configured MongoDB database." }, { status: 503 });
    }

    const updates: Record<(typeof profileFields)[number], string> = {
      username: "",
      displayName: "",
      email: "",
      phone: "",
      gender: "",
      birthDate: "",
      city: "",
      country: "",
      bio: "",
    };

    for (const field of profileFields) {
      if (typeof body[field] !== "string") {
        return NextResponse.json({ error: "All profile fields must be text values." }, { status: 400 });
      }
      updates[field] = body[field].trim();
    }

    updates.username = normalizeUsername(updates.username);
    if (!isValidUsername(updates.username)) {
      return NextResponse.json({ error: "Username must use 3–24 letters, numbers, or underscores." }, { status: 400 });
    }
    if (updates.displayName.length < 2 || updates.displayName.length > 80) {
      return NextResponse.json({ error: "Name must be between 2 and 80 characters." }, { status: 400 });
    }
    if (
      updates.email.length > 254 ||
      (updates.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updates.email))
    ) {
      return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    }
    if (updates.phone.length > 30 || updates.gender.length > 40 || updates.city.length > 100 || updates.country.length > 100) {
      return NextResponse.json({ error: "One or more profile fields are too long." }, { status: 400 });
    }
    if (updates.bio.length > 500) {
      return NextResponse.json({ error: "About me must be 500 characters or fewer." }, { status: 400 });
    }
    if (
      updates.birthDate &&
      (!/^\d{4}-\d{2}-\d{2}$/.test(updates.birthDate) ||
        Number.isNaN(Date.parse(`${updates.birthDate}T00:00:00Z`)) ||
        new Date(`${updates.birthDate}T00:00:00Z`).toISOString().slice(0, 10) !== updates.birthDate ||
        updates.birthDate > new Date().toISOString().slice(0, 10))
    ) {
      return NextResponse.json({ error: "Enter a valid date of birth." }, { status: 400 });
    }

    await User.findByIdAndUpdate(currentUser.id, { $set: updates }, { runValidators: true }).exec();
    return NextResponse.json({ user: await getCurrentUser() });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
      return NextResponse.json({ error: "That username is already in use." }, { status: 409 });
    }
    console.error("Could not update profile:", error);
    return NextResponse.json({ error: "Could not save your profile. Please try again." }, { status: 500 });
  }
}
