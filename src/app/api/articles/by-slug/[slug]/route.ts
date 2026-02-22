import { NextResponse } from "next/server";
import { getArticleBySlug } from "@/lib/articles";
import {
  generateCanonicalUrl,
  generateOpenGraphData,
  generateTwitterCardData,
  generateStructuredData,
  countWords,
} from "@/lib/seo-utils";

const baseUrl = () => process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3030";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const article = await getArticleBySlug(slug);

    if (!article || !article.published) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const siteUrl = baseUrl();

    const seo = {
      title: article.seoTitle || article.title,
      description: article.seoDescription || article.excerpt || article.description,
      keywords: article.keywords ?? [],
      canonicalUrl: generateCanonicalUrl(article.slug, siteUrl),
      metaRobots: article.metaRobots ?? "index, follow",
    };

    const openGraph = generateOpenGraphData(article, siteUrl);
    const twitter = generateTwitterCardData(article, siteUrl);
    const structuredData = generateStructuredData(article, siteUrl);
    const metadata = {
      readingTime: article.readingTime ?? 0,
      wordCount: countWords(article.body),
      lastModified: article.updatedAt,
    };

    const res = NextResponse.json({
      article,
      seo,
      openGraph,
      twitter,
      structuredData,
      metadata,
    });
    res.headers.set("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=300");
    return res;
  } catch (error) {
    console.error("[main-site /api/articles/by-slug]", error);
    return NextResponse.json(
      { error: "Failed to fetch article" },
      { status: 500 }
    );
  }
}
