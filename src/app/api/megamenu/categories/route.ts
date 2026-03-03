import { NextResponse } from "next/server";
import { getMegamenuDataForUI } from "@/lib/megamenu";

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

export async function GET() {
  try {
    const data = await getMegamenuDataForUI();
    const res = NextResponse.json(data);
    res.headers.set("Cache-Control", "public, s-maxage=300, stale-while-revalidate=300");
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
