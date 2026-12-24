import mongoose from "mongoose";
import connectDB from "@/lib/db";

/**
 * "Notify me" and "Register your business" requests, kept in their own
 * collection. Separate from VendorProfile on purpose: a request is not an
 * account and never becomes a public listing by itself.
 */
export const LEADS_COLLECTION = "marketplaceleads";

export type MarketplaceLead = {
  type: "notify" | "business";
  email: string;
  /** Vendor category slug, or "all". */
  category: string;
  businessName?: string;
  contactName?: string;
  phone?: string;
  city?: string;
};

/** One record per person, type and category; sending again updates it. Throws if it is not stored. */
export async function saveMarketplaceLead({ type, email, category, ...details }: MarketplaceLead): Promise<void> {
  await connectDB();
  const now = new Date();
  const result = await mongoose.connection.collection(LEADS_COLLECTION).updateOne(
    { type, email, category },
    { $set: { ...details, updatedAt: now }, $setOnInsert: { status: "new", createdAt: now } },
    { upsert: true }
  );
  if (!result.acknowledged) throw new Error("Lead was not acknowledged by the database");
}
