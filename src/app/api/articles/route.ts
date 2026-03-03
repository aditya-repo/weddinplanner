import { NextResponse } from "next/server";
import { getArticles } from "@/lib/articles";
import { getSiteUrl } from "@/lib/site-config";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const published = searchParams.get("published") ?? "true";
    const publishedOnly = published === "true";
    const includeSeo = searchParams.get("seo") === "true";

    const articles = await getArticles(publishedOnly, { limit: 2000 });
    const siteUrl = await getSiteUrl();
    const list = includeSeo
      ? articles.map((article) => ({
          article,
          seo: {
            title: article.seoTitle || article.title,
            description: article.seoDescription || article.excerpt || article.description,
            keywords: article.keywords ?? [],
            canonicalUrl: `${siteUrl.replace(/\/$/, "")}/blog/${article.slug}`,
            metaRobots: article.metaRobots ?? "index, follow",
          },
        }))
      : articles;

    const res = NextResponse.json({ articles: list });
    res.headers.set("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=300");
    return res;
  } catch (error) {
    console.error("[main-site /api/articles]", error);
    return NextResponse.json(
      { error: "Failed to fetch articles" },
      { status: 500 }
    );
  }
}
