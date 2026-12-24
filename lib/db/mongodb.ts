import "server-only";
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

declare global {
  var mongoConnection: Promise<typeof mongoose> | undefined;
}

export async function connectMongo(): Promise<typeof mongoose> {
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (mongoose.connection.readyState === 1) return mongoose;

  globalThis.mongoConnection ??= mongoose.connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 30000,
    maxPoolSize: 50,
    minPoolSize: 5,
    maxIdleTimeMS: 300000,
  });

  try {
    await globalThis.mongoConnection;
    return mongoose;
  } catch (error) {
    globalThis.mongoConnection = undefined;
    throw error;
  }
}
