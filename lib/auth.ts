import "server-only";
import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { Types } from "mongoose";
import { connectMongo } from "./db/mongodb";
import { Favorite, QuestionAttempt, Session, User } from "./db/models";

const SESSION_COOKIE = "indiabix_session";
const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000;
const PASSWORD_KEY_LENGTH = 64;

export type PublicUser = {
  id: string;
  username: string;
  displayName: string;
  email: string;
  phone: string;
  gender: string;
  birthDate: string;
  city: string;
  country: string;
  bio: string;
  role: "student";
  createdAt: string;
};

export type ProgressSummary = {
  answers: number;
  correctAnswers: number;
  accuracy: number;
  favorites: number;
  topics: {
    slug: string;
    title: string;
    answers: number;
    correctAnswers: number;
    accuracy: number;
    lastAnswered: string;
  }[];
};

function deriveKey(password: string, salt: Buffer) {
  return new Promise<Buffer>((resolve, reject) => {
    scryptCallback(password, salt, PASSWORD_KEY_LENGTH, (error, key) => {
      if (error) reject(error);
      else resolve(key);
    });
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await deriveKey(password, salt);
  return `${salt.toString("hex")}:${key.toString("hex")}`;
}

export async function verifyPassword(password: string, storedHash: string) {
  const [saltHex, keyHex] = storedHash.split(":");
  if (!saltHex || !keyHex || !/^[a-f0-9]{32}$/i.test(saltHex) || !/^[a-f0-9]{128}$/i.test(keyHex)) {
    return false;
  }

  const expected = Buffer.from(keyHex, "hex");
  const actual = await deriveKey(password, Buffer.from(saltHex, "hex"));
  return timingSafeEqual(expected, actual);
}

export function normalizeUsername(value: string) {
  return value.trim().toLowerCase();
}

export function isValidUsername(value: string) {
  return /^[a-z0-9_]{3,24}$/.test(value);
}

function hashSessionToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

async function requireDatabase() {
  if (!(await connectMongo())) {
    throw new Error("MONGODB_URI is not configured.");
  }
}

export async function createSession(userId: string) {
  await requireDatabase();

  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);
  await Session.create({
    userId: new Types.ObjectId(userId),
    tokenHash: hashSessionToken(token),
    expiresAt,
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  cookieStore.delete(SESSION_COOKIE);

  if (!token) return;
  await requireDatabase();
  await Session.deleteOne({ tokenHash: hashSessionToken(token) }).exec();
}

export async function getCurrentUser(): Promise<PublicUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  await requireDatabase();
  const tokenHash = hashSessionToken(token);
  const session = await Session.findOne({
    tokenHash,
    expiresAt: { $gt: new Date() },
  }).lean().exec();

  if (!session) return null;

  const user = await User.findById(session.userId).select("-passwordHash").lean().exec();
  if (!user) {
    await Session.deleteOne({ _id: session._id }).exec();
    return null;
  }

  return {
    id: String(user._id),
    username: user.username,
    displayName: user.displayName,
    email: user.email,
    phone: user.phone,
    gender: user.gender,
    birthDate: user.birthDate,
    city: user.city,
    country: user.country,
    bio: user.bio,
    role: "student",
    createdAt: user.createdAt.toISOString(),
  };
}

export async function getProgressSummary(userId: string): Promise<ProgressSummary> {
  await requireDatabase();
  const userObjectId = new Types.ObjectId(userId);

  const [answers, correctAnswers, favorites, topicRows] = await Promise.all([
    QuestionAttempt.countDocuments({ userId: userObjectId }).exec(),
    QuestionAttempt.countDocuments({ userId: userObjectId, isCorrect: true }).exec(),
    Favorite.countDocuments({ userId: userObjectId }).exec(),
    QuestionAttempt.aggregate<{
      slug: string;
      title: string;
      answers: number;
      correctAnswers: number;
      lastAnswered: Date;
    }>([
      { $match: { userId: userObjectId } },
      {
        $group: {
          _id: "$topicSlug",
          answers: { $sum: 1 },
          correctAnswers: { $sum: { $cond: ["$isCorrect", 1, 0] } },
          lastAnswered: { $max: "$createdAt" },
        },
      },
      {
        $lookup: {
          from: "topics",
          localField: "_id",
          foreignField: "slug",
          as: "topic",
        },
      },
      { $unwind: { path: "$topic", preserveNullAndEmptyArrays: true } },
      {
        $project: {
          _id: 0,
          slug: "$_id",
          title: { $ifNull: ["$topic.title", "$_id"] },
          answers: 1,
          correctAnswers: 1,
          lastAnswered: 1,
        },
      },
      { $sort: { lastAnswered: -1 } },
    ]).exec(),
  ]);

  return {
    answers,
    correctAnswers,
    accuracy: answers ? Math.round((correctAnswers / answers) * 100) : 0,
    favorites,
    topics: topicRows.map((topic) => ({
      ...topic,
      accuracy: topic.answers ? Math.round((topic.correctAnswers / topic.answers) * 100) : 0,
      lastAnswered: topic.lastAnswered.toISOString(),
    })),
  };
}
