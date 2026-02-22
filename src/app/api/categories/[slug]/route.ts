import { NextResponse } from "next/server";
import { getCategoryBySlug } from "@/lib/categories";
import { getArticles } from "@/lib/articles";
import type { ArticleType } from "@/lib/articles";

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

const baseUrl = () => process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3030";

function belongsToCategory(article: ArticleType, categoryId: string, slug: string): boolean {
  if (article.categoryIds?.includes(categoryId)) return true;
  if (article.categorySlugs?.some((s) => s.toLowerCase() === slug.toLowerCase())) return true;
  if (article.categoriesData?.some((c) => c.id === categoryId || c.slug?.toLowerCase() === slug.toLowerCase())) return true;
  if (article.categoryId === categoryId) return true;
  if (article.categorySlug?.toLowerCase() === slug.toLowerCase()) return true;
  if (article.category?.toLowerCase() === slug.toLowerCase()) return true;
  return false;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const articlesPerPage = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "10", 10)));
    const siteUrl = baseUrl();

    const category = await getCategoryBySlug(slug);
    if (!category) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    const allArticles = await getArticles(true);
    const categoryArticles = allArticles
      .filter((a) => belongsToCategory(a, category.id, slug))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const totalArticles = categoryArticles.length;
    const totalPages = Math.ceil(totalArticles / articlesPerPage);
    const start = (page - 1) * articlesPerPage;
    const paginated = categoryArticles.slice(start, start + articlesPerPage);

    const articles: CategoryArticleResponse[] = paginated.map((a) => ({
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
