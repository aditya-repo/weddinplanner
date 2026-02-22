import { NextResponse } from "next/server";
import { getMegamenu } from "@/lib/megamenu";
import { getCategories } from "@/lib/categories";
import { getArticles } from "@/lib/articles";

export type MegamenuCategoryResponse = {
  id: string;
  name: string;
  url: string;
  order: number;
};

export type MegamenuTrendingCategoryResponse = {
  id: string;
  name: string;
  url: string;
  order: number;
};

export type MegamenuTrendingBlogResponse = {
  id: string;
  title: string;
  url: string;
};

const baseUrl = () => process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3030";

export async function GET() {
  try {
    const siteUrl = baseUrl();

    const [megamenu, articles] = await Promise.all([
      getMegamenu(),
      getArticles(true),
    ]);

    if (!megamenu) {
      return NextResponse.json(
        { browseByCategory: [], trendingCategories: [], trendingBlogs: [] },
        { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }
      );
    }

    const allCategories = await getCategories();
    const categoryMap = new Map(allCategories.map((c) => [c.id, c]));

    const toCategoryResponse = (item: { id: string; name: string; slug: string; order: number }): MegamenuCategoryResponse => ({
      id: item.id,
      name: item.name,
      url: `${siteUrl}/blog/category/${item.slug}`,
      order: item.order,
    });

    let browseByCategory: MegamenuCategoryResponse[] = [];
    if (megamenu.categories?.length) {
      browseByCategory = megamenu.categories
        .map((item) => {
          const cat = categoryMap.get(item.id) ?? item;
          return toCategoryResponse({
            id: cat.id ?? item.id,
            name: cat.name ?? item.name,
            slug: (cat as { slug?: string }).slug ?? item.slug,
            order: item.order,
          });
        })
        .sort((a, b) => a.order - b.order);
    }

    let trendingCategories: MegamenuTrendingCategoryResponse[] = [];
    if (megamenu.trendingCategories?.length) {
      trendingCategories = megamenu.trendingCategories
        .map((item) => {
          const cat = categoryMap.get(item.id) ?? item;
          return {
            ...toCategoryResponse({
              id: cat.id ?? item.id,
              name: cat.name ?? item.name,
              slug: (cat as { slug?: string }).slug ?? item.slug,
              order: item.order,
            }),
          };
        })
        .sort((a, b) => a.order - b.order);
    }

    const trendingBlogs: MegamenuTrendingBlogResponse[] = articles
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10)
      .map((a) => ({
        id: a.id,
        title: a.title,
        url: `${siteUrl}/blog/${a.slug}`,
      }));

    const res = NextResponse.json({
      browseByCategory,
      trendingCategories,
      trendingBlogs,
    });
    res.headers.set("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
    return res;
  } catch (error) {
    console.error("[megamenu/categories]", error);
    return NextResponse.json(
      {
        error: "Failed to fetch megamenu data",
        browseByCategory: [],
        trendingCategories: [],
        trendingBlogs: [],
      },
      { status: 500 }
    );
  }
}
