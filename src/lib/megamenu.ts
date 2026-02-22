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

function baseUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3030";
}

export async function getMegamenu(): Promise<MegamenuType | null> {
  await connectDB();
  const megamenu = await Megamenu.findOne().lean();
  if (!megamenu) return null;
  return toMegamenuType(megamenu as IMegamenu);
}

/** Use this from server components instead of fetching /api/megamenu/categories */
export async function getMegamenuDataForUI(): Promise<MegamenuDataForUI> {
  const siteUrl = baseUrl();
  const empty: MegamenuDataForUI = {
    browseByCategory: [],
    trendingCategories: [],
    trendingBlogs: [],
  };
  try {
    const [megamenu, articles, allCategories] = await Promise.all([
      getMegamenu(),
      getArticles(true),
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
        url: `${siteUrl}/blog/category/${slug}`,
        order: item.order,
      };
    };

    const browseByCategory = (megamenu.categories ?? [])
      .map(toItem)
      .sort((a, b) => a.order - b.order);
    const trendingCategories = (megamenu.trendingCategories ?? [])
      .map(toItem)
      .sort((a, b) => a.order - b.order);
    const trendingBlogs = [...articles]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10)
      .map((a) => ({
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
    console.error("[getMegamenuDataForUI]", err);
    return empty;
  }
}
