import { cache } from "react";
import type { PipelineStage } from "mongoose";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import { vendorCategories, type VendorCategory } from "@/lib/vendor-categories";

/**
 * Read-only access to the vendor collections that the dashboard API owns
 * (VendorProfile, VendorCategory, City). Nothing here writes to them.
 *
 * Signup makes an account "active" straight away, so "active" alone does not
 * mean approved. A vendor is public only when an admin has also given it a badge.
 */
const PUBLIC_VENDOR = { status: "active", badge: { $in: ["verified", "premium", "featured"] } };

export const VENDORS_PER_PAGE = 12;

/** Only what a public page may show. Email, phone and password are never selected. */
export type PublicVendor = {
  id: string;
  name: string;
  city: string;
  description: string;
  image?: string;
};

export type VendorQuery = { q?: string; city?: string; sort?: "newest" | "name"; page?: number };

export type VendorResult =
  | { state: "error" }
  /** No verified vendor in this category at all. */
  | { state: "empty" }
  /** The category has vendors, but none match the filters. */
  | { state: "no-results"; cities: string[] }
  | { state: "live"; cities: string[]; vendors: PublicVendor[]; total: number; page: number; totalPages: number };

async function collection(name: string) {
  await connectDB();
  return mongoose.connection.collection(name);
}

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Uploaded images are stored as keys. They can be shown once
 * VENDOR_IMAGE_BASE_URL points at the public host of that storage.
 */
function imageUrl(value: unknown): string | undefined {
  if (typeof value !== "string" || !value) return undefined;
  if (value.startsWith("https://")) return value;
  const base = process.env.VENDOR_IMAGE_BASE_URL?.replace(/\/$/, "");
  return base ? `${base}/${value.replace(/^\/+/, "")}` : undefined;
}

type VendorRow = {
  _id: unknown;
  brandname?: string;
  description?: string;
  image?: string;
  cityName?: string;
  cover?: { compressedKey?: string; key?: string };
};

const toPublicVendor = (row: VendorRow): PublicVendor => ({
  id: String(row._id),
  name: row.brandname ?? "",
  city: row.cityName ?? "",
  description: row.description ?? "",
  image: imageUrl(row.cover?.compressedKey ?? row.cover?.key ?? row.image),
});

/** City name from the City collection, else from the vendor's own address. */
const withCityName: PipelineStage.FacetPipelineStage[] = [
  { $lookup: { from: "cities", localField: "city", foreignField: "_id", as: "cityDoc" } },
  { $set: { cityName: { $ifNull: [{ $first: "$cityDoc.cityname" }, { $ifNull: ["$address.city", ""] }] } } },
];

const publicFields: PipelineStage.FacetPipelineStage = {
  $project: {
    brandname: 1,
    description: 1,
    image: 1,
    cityName: 1,
    cover: { $first: { $filter: { input: { $ifNull: ["$portfolioImages", []] }, cond: "$$this.isMainCover" } } },
  },
};

async function categoryIds(category: VendorCategory) {
  const docs = await (await collection("vendorcategories"))
    .find({ slug: { $in: category.dbSlugs } })
    .project({ _id: 1 })
    .toArray();
  return docs.map((d) => d._id);
}

/** Slugs of the categories that have at least one verified vendor. Throws if the database fails. */
export const getLiveVendorSlugs = cache(async (): Promise<string[]> => {
  const profiles = await collection("vendorprofiles");
  const ids = await profiles.distinct("categoryId", PUBLIC_VENDOR);
  if (!ids.length) return [];
  const docs = await (await collection("vendorcategories")).find({ _id: { $in: ids } }).project({ slug: 1 }).toArray();
  const slugs = new Set(docs.map((d) => d.slug as string));
  return vendorCategories.filter((c) => c.dbSlugs.some((s) => slugs.has(s))).map((c) => c.slug);
});

/** For badges on cached pages: if the database fails, nothing is claimed to be live. */
export async function getLiveVendorSlugsSafe(): Promise<string[]> {
  try {
    return await getLiveVendorSlugs();
  } catch (error) {
    console.error("[vendors] could not check live categories", error);
    return [];
  }
}

export async function getVendors(category: VendorCategory, query: VendorQuery = {}): Promise<VendorResult> {
  try {
    if (!(await getLiveVendorSlugs()).includes(category.slug)) return { state: "empty" };

    const page = Math.max(1, query.page ?? 1);
    const filters: Record<string, unknown> = {};
    if (query.q) {
      const text = { $regex: escapeRegex(query.q), $options: "i" };
      filters.$or = [{ brandname: text }, { description: text }, { cityName: text }];
    }
    if (query.city) filters.cityName = { $regex: `^${escapeRegex(query.city)}$`, $options: "i" };

    const [result] = await (await collection("vendorprofiles"))
      .aggregate<{ cities: { _id: string }[]; count: { n: number }[]; rows: VendorRow[] }>([
        { $match: { ...PUBLIC_VENDOR, categoryId: { $in: await categoryIds(category) } } },
        ...withCityName,
        {
          $facet: {
            cities: [{ $match: { cityName: { $ne: "" } } }, { $group: { _id: "$cityName" } }, { $sort: { _id: 1 } }],
            count: [{ $match: filters }, { $count: "n" }],
            rows: [
              { $match: filters },
              { $sort: query.sort === "name" ? { brandname: 1, _id: 1 } : { createdAt: -1, _id: 1 } },
              { $skip: (page - 1) * VENDORS_PER_PAGE },
              { $limit: VENDORS_PER_PAGE },
              publicFields,
            ],
          },
        },
      ])
      .toArray();

    const cities = result.cities.map((c) => c._id);
    const total = result.count[0]?.n ?? 0;
    if (!result.rows.length) return { state: "no-results", cities };
    return {
      state: "live",
      cities,
      vendors: result.rows.map(toPublicVendor),
      total,
      page,
      totalPages: Math.ceil(total / VENDORS_PER_PAGE),
    };
  } catch (error) {
    console.error(`[vendors] could not load ${category.slug}`, error);
    return { state: "error" };
  }
}

/** One verified vendor of this category, or null. Throws if the database fails. */
export const getVendor = cache(async (category: VendorCategory, id: string): Promise<PublicVendor | null> => {
  if (!/^[a-f\d]{24}$/i.test(id)) return null;
  const [row] = await (await collection("vendorprofiles"))
    .aggregate<VendorRow>([
      {
        $match: {
          ...PUBLIC_VENDOR,
          _id: new mongoose.Types.ObjectId(id),
          categoryId: { $in: await categoryIds(category) },
        },
      },
      ...withCityName,
      publicFields,
    ])
    .toArray();
  return row ? toPublicVendor(row) : null;
});
