import { cache } from "react";
import { unstable_cache } from "next/cache";
import connectDB from "@/lib/db";
import Megamenu, { IMegamenu, IMegamenuItem } from "@/models/Megamenu";
import { getCategories } from "@/lib/categories";
import { getArticles } from "@/lib/articles";

export type MegamenuType = {
  id: string;
  categories: IMegamenuItem[];
  trendingCategories: IMegamenuItem[];
  createdAt: string;
  updatedAt: string;
};

export type MegamenuDataForUI = {
  browseByCategory: { id: string; name: string; url: string; order: number }[];
  trendingCategories: { id: string; name: string; url: string; order: number }[];
  trendingBlogs: { id: string; title: string; url: string }[];
};

function toMegamenuType(doc: IMegamenu): MegamenuType {
  return {
    id: doc._id?.toString() ?? "",
    categories: doc.categories ?? [],
    trendingCategories: doc.trendingCategories ?? [],
    createdAt: doc.createdAt?.toISOString?.() ?? "",
    updatedAt: doc.updatedAt?.toISOString?.() ?? "",
  };
}

import { getSiteUrl } from "@/lib/site-config";

function isLikelyMongoConnectError(err: unknown): boolean {
  const msg = String((err as { message?: unknown } | null)?.message ?? err);
  if (msg.includes("querySrv") && (msg.includes("ECONNREFUSED") || msg.includes("ENOTFOUND"))) {
    return true;
  }
  if (!err || typeof err !== "object") return false;
  const e = err as Record<string, unknown>;
  return (
    e.name === "MongoServerSelectionError" ||
    (e.code === "ECONNREFUSED" && e.syscall === "querySrv") ||
    (e.code === "ENOTFOUND" && e.syscall === "querySrv") ||
    (e.code === "ETIMEOUT" && (e.syscall === "querySrv" || e.syscall === "connect"))
  );
}

async function getMegamenuImpl(): Promise<MegamenuType | null> {
  await connectDB();
  const megamenu = await Megamenu.findOne().lean();
  if (!megamenu) return null;
  return toMegamenuType(megamenu as IMegamenu);
}

/** Cached per request. */
export const getMegamenu = cache(getMegamenuImpl);

async function getMegamenuDataForUIImpl(): Promise<MegamenuDataForUI> {
  const siteUrl = await getSiteUrl();
  const empty: MegamenuDataForUI = {
    browseByCategory: [],
    trendingCategories: [],
    trendingBlogs: [],
  };
  try {
    const [megamenu, articles, allCategories] = await Promise.all([
      getMegamenu(),
      getArticles(true, { limit: 10 }),
      getCategories(),
    ]);
    if (!megamenu) return empty;

    const categoryMap = new Map(allCategories.map((c) => [c.id, c]));

    const toItem = (item: IMegamenuItem) => {
      const cat = categoryMap.get(item.id) ?? item;
      const slug = "slug" in cat ? (cat as { slug: string }).slug : item.slug;
      return {
        id: cat.id ?? item.id,
        name: cat.name ?? item.name,
        url: `${siteUrl}/blog/${slug}`,
        order: item.order,
      };
    };

    const browseByCategory = (megamenu.categories ?? [])
      .map(toItem)
      .sort((a, b) => a.order - b.order);
    const trendingCategories = (megamenu.trendingCategories ?? [])
      .map(toItem)
      .sort((a, b) => a.order - b.order);
    const trendingBlogs = articles.map((a) => ({
      id: a.id,
      title: a.title,
      url: `${siteUrl}/blog/${a.slug}`,
    }));

    return {
      browseByCategory,
      trendingCategories,
      trendingBlogs,
    };
  } catch (err) {
    if (!isLikelyMongoConnectError(err)) {
      console.error("[getMegamenuDataForUI]", err);
    }
    return empty;
  }
}

/** Cached per request (React cache) and revalidated every 5 min across requests (unstable_cache). Use from server components or API routes. */
export const getMegamenuDataForUI = cache(
  unstable_cache(getMegamenuDataForUIImpl, ["megamenu-data"], {
    revalidate: 300,
  })
);
