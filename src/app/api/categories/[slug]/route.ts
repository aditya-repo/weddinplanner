import { NextResponse } from "next/server";
import { getCategoryBySlug } from "@/lib/categories";
import {
  getArticlesInCategory,
  getArticlesInCategoryCount,
} from "@/lib/articles";

export type CategoryArticleResponse = {
  id: string;
  title: string;
  slug: string;
  description: string;
  excerpt: string;
  coverImage: string;
  coverImageAlt: string;
  readingTime: number;
  createdAt: string;
  author?: { name: string };
  url: string;
};

export type CategoryResponse = {
  category: {
    id: string;
    name: string;
    slug: string;
    description?: string;
    seoTitle?: string;
    seoDescription?: string;
    metaKeywords?: string[];
    focusKeyword?: string;
    metaRobots?: string;
    coverImage?: string;
    coverImageAlt?: string;
    ogImage?: string;
    priority?: number;
    changeFrequency?: string;
    articleCount: number;
  };
  articles: CategoryArticleResponse[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalArticles: number;
    articlesPerPage: number;
  };
};

import { getSiteUrl } from "@/lib/site-config";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const articlesPerPage = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "10", 10)));
    const siteUrl = await getSiteUrl();

    const category = await getCategoryBySlug(slug);
    if (!category) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    const skip = (page - 1) * articlesPerPage;
    const [categoryArticles, totalArticles] = await Promise.all([
      getArticlesInCategory(category.id, category.slug, category.name, {
        limit: articlesPerPage,
        skip,
      }),
      getArticlesInCategoryCount(category.id, category.slug, category.name),
    ]);
    const totalPages = Math.ceil(totalArticles / articlesPerPage);

    const articles: CategoryArticleResponse[] = categoryArticles.map((a) => ({
      id: a.id,
      title: a.title,
      slug: a.slug,
      description: a.description,
      excerpt: a.excerpt || a.description,
      coverImage: a.coverImage || "",
      coverImageAlt: a.coverImageAlt || "",
      readingTime: a.readingTime ?? 0,
      createdAt: a.createdAt,
      author: a.author ? { name: a.author.name } : undefined,
      url: `${siteUrl}/blog/${a.slug}`,
    }));

    const response: CategoryResponse = {
      category: {
        id: category.id,
        name: category.name,
        slug: category.slug,
        description: category.description,
        seoTitle: category.seoTitle,
        seoDescription: category.seoDescription,
        metaKeywords: category.metaKeywords,
        focusKeyword: category.focusKeyword,
        metaRobots: category.metaRobots,
        coverImage: category.coverImage,
        coverImageAlt: category.coverImageAlt,
        ogImage: category.ogImage,
        priority: category.priority,
        changeFrequency: category.changeFrequency,
        articleCount: totalArticles,
      },
      articles,
      pagination: {
        currentPage: page,
        totalPages,
        totalArticles,
        articlesPerPage,
      },
    };

    const res = NextResponse.json(response);
    res.headers.set("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
    return res;
  } catch (error) {
    console.error("[api/categories/[slug]]", error);
    return NextResponse.json(
      {
        error: "Failed to fetch category data",
        category: null,
        articles: [],
        pagination: {
          currentPage: 1,
          totalPages: 0,
          totalArticles: 0,
          articlesPerPage: 10,
        },
      },
      { status: 500 }
    );
  }
}
