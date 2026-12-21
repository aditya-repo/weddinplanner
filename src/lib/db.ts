import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  lastFailAt?: number;
  lastFailError?: unknown;
};

declare global {
  var mongoose: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongoose ?? { conn: null, promise: null };
if (!global.mongoose) global.mongoose = cached;

function isLikelyMongoConnectError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const e = err as Record<string, unknown>;
  const code = e.code;
  const name = e.name;
  const syscall = e.syscall;
  // Common cases in local dev when DNS / outbound network blocks SRV lookups or server selection.
  return (
    name === "MongoServerSelectionError" ||
    (code === "ECONNREFUSED" && syscall === "querySrv") ||
    (code === "ENOTFOUND" && syscall === "querySrv") ||
    (code === "ETIMEOUT" && (syscall === "querySrv" || syscall === "connect"))
  );
}

async function connectDB(): Promise<typeof mongoose> {
  if (!MONGODB_URI) {
    throw new Error("Please add MONGODB_URI to your .env.local file");
  }

  if (cached.conn) return cached.conn;

  // Avoid repeatedly retrying a failing connection on every request/render.
  const COOLDOWN_MS = 60_000;
  if (cached.lastFailAt && Date.now() - cached.lastFailAt < COOLDOWN_MS) {
    throw cached.lastFailError ?? new Error("MongoDB connection recently failed");
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 4000,
      connectTimeoutMS: 4000,
    });
  }

  try {
    cached.conn = await cached.promise;
    cached.lastFailAt = undefined;
    cached.lastFailError = undefined;
  } catch (e) {
    cached.promise = null;
    cached.lastFailAt = Date.now();
    cached.lastFailError = e;
    if (process.env.NODE_ENV === "development" && isLikelyMongoConnectError(e)) {
      console.warn(
        "[connectDB] MongoDB unavailable (dev). Blog/megamenu data will be empty until MongoDB is reachable."
      );
    }
    throw e;
  }

  return cached.conn;
}

export default connectDB;
