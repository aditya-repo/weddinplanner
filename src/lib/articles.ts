import { cache } from "react";
import connectDB from "@/lib/db";
import Article from "@/models/Article";
import type { Types } from "mongoose";

export type ArticleType = {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage?: string;
  coverImageAlt?: string;
  coverImageDimensions?: { width: number; height: number };
  seoTitle?: string;
  seoDescription?: string;
  body: unknown;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  keywords?: string[];
  author?: { name: string; bio?: string; profileImage?: string };
  category?: string;
  categoryId?: string;
  categorySlug?: string;
  categoryIds?: string[];
  categorySlugs?: string[];
  categoryData?: { id: string; name: string; slug: string };
  categoriesData?: Array<{ id: string; name: string; slug: string }>;
  readingTime?: number;
  excerpt?: string;
  metaRobots?: string;
  ogImage?: string;
  htmlContent?: string;
  relatedArticleIds?: string[];
  faqs?: { question: string; answer: string }[];
};

function toArticleType(doc: Record<string, unknown>): ArticleType {
  const catId = doc.categoryId as { _id?: string; name?: string; slug?: string } | undefined;
  const catIds = doc.categoryIds as Array<{ _id?: string; name?: string; slug?: string }> | undefined;
  let categoryData: { id: string; name: string; slug: string } | undefined;
  let categoriesData: Array<{ id: string; name: string; slug: string }> | undefined;
  let category: string | undefined;
  let categoryId: string | undefined;
  let categorySlug: string | undefined;
  let categoryIds: string[] | undefined;
  let categorySlugs: string[] | undefined;

  if (catIds && Array.isArray(catIds) && catIds.length > 0) {
    if (typeof catIds[0] === "object" && catIds[0]?.name) {
      categoriesData = catIds.map((c: { _id?: string; name?: string; slug?: string }) => ({
        id: String(c._id),
        name: c.name ?? "",
        slug: c.slug ?? "",
      }));
      categoryIds = categoriesData.map((c) => c.id);
      categorySlugs = categoriesData.map((c) => c.slug);
      if (categoriesData.length > 0) {
        categoryData = categoriesData[0];
        category = categoryData.name;
        categoryId = categoryData.id;
        categorySlug = categoryData.slug;
      }
    }
  } else if (catId && typeof catId === "object" && catId.name) {
    categoryData = {
      id: String(catId._id),
      name: catId.name,
      slug: catId.slug ?? "",
    };
    category = catId.name;
    categoryId = String(catId._id);
    categorySlug = catId.slug;
    categoriesData = [categoryData];
    categoryIds = [categoryId];
    categorySlugs = categorySlug ? [categorySlug] : [];
  }

  return {
    id: String(doc._id),
    title: doc.title as string,
    slug: doc.slug as string,
    description: doc.description as string,
    coverImage: doc.coverImage as string | undefined,
    coverImageAlt: doc.coverImageAlt as string | undefined,
    coverImageDimensions: doc.coverImageDimensions as { width: number; height: number } | undefined,
    seoTitle: doc.seoTitle as string | undefined,
    seoDescription: doc.seoDescription as string | undefined,
    body: doc.body,
    published: Boolean(doc.published),
    createdAt: (doc.createdAt as Date)?.toISOString?.() ?? "",
    updatedAt: (doc.updatedAt as Date)?.toISOString?.() ?? "",
    keywords: doc.keywords as string[] | undefined,
    author: doc.author as ArticleType["author"],
    category,
    categoryId,
    categorySlug,
    categoryIds,
    categorySlugs,
    categoryData,
    categoriesData,
    readingTime: doc.readingTime as number | undefined,
    excerpt: doc.excerpt as string | undefined,
    metaRobots: doc.metaRobots as string | undefined,
    ogImage: doc.ogImage as string | undefined,
    htmlContent: doc.htmlContent as string | undefined,
    relatedArticleIds: (doc.relatedArticleIds as string[] | undefined)?.map(String),
    faqs: doc.faqs as { question: string; answer: string }[] | undefined,
  };
}

export type GetArticlesOptions = {
  limit?: number;
  skip?: number;
};

const DEFAULT_LIMIT = 10;

async function getArticlesImpl(
  publishedOnly = true,
  options?: GetArticlesOptions
): Promise<ArticleType[]> {
  await connectDB();
  const query = publishedOnly ? { published: true } : {};
  const limit = options?.limit ?? DEFAULT_LIMIT;
  const skip = options?.skip ?? 0;
  const articles = await Article.find(query)
    .populate("categoryId", "name slug")
    .populate("categoryIds", "name slug")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .lean();
  return articles.map((a) => toArticleType(a as Record<string, unknown>));
}

/** Cached per request; use options to control limit (default 10) and skip for pagination. */
export const getArticles = cache(getArticlesImpl);

async function getArticlesCountImpl(publishedOnly = true): Promise<number> {
  await connectDB();
  const query = publishedOnly ? { published: true } : {};
  return Article.countDocuments(query);
}

/** Cached per request. Use for pagination total. */
export const getArticlesCount = cache(getArticlesCountImpl);

async function getArticleBySlugImpl(slug: string): Promise<ArticleType | null> {
  await connectDB();
  const article = await Article.findOne({ slug })
    .populate("categoryId", "name slug")
    .populate("categoryIds", "name slug")
    .lean();
  if (!article) return null;
  return toArticleType(article as Record<string, unknown>);
}

/** Cached per request; dedupes metadata + page body when both call with same slug. */
export const getArticleBySlug = cache(getArticleBySlugImpl);

async function getRecommendedArticlesImpl(
  excludeSlug: string,
  limit: number
): Promise<ArticleType[]> {
  await connectDB();
  const articles = await Article.find({
    published: true,
    slug: { $ne: excludeSlug },
  })
    .populate("categoryId", "name slug")
    .populate("categoryIds", "name slug")
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
  return articles.map((a) => toArticleType(a as Record<string, unknown>));
}

/** Cached per request. Returns up to `limit` published articles excluding `excludeSlug`. */
export const getRecommendedArticles = cache(getRecommendedArticlesImpl);

/** Articles in a category with limit/skip for pagination. Not cached (category + page vary). */
export async function getArticlesInCategory(
  categoryId: string,
  categorySlug: string,
  categoryName: string,
  options: { limit: number; skip: number }
): Promise<ArticleType[]> {
  await connectDB();
  const id = categoryId as unknown as Types.ObjectId;
  const query = {
    published: true,
    $or: [
      { categoryId: id },
      { categoryIds: id },
      { categorySlugs: categorySlug },
      { category: categoryName },
    ],
  };
  const articles = await Article.find(query)
    .populate("categoryId", "name slug")
    .populate("categoryIds", "name slug")
    .sort({ createdAt: -1 })
    .skip(options.skip)
    .limit(options.limit)
    .lean();
  return articles.map((a) => toArticleType(a as Record<string, unknown>));
}

/** Total count of published articles in a category. */
export async function getArticlesInCategoryCount(
  categoryId: string,
  categorySlug: string,
  categoryName: string
): Promise<number> {
  await connectDB();
  const id = categoryId as unknown as Types.ObjectId;
  return Article.countDocuments({
    published: true,
    $or: [
      { categoryId: id },
      { categoryIds: id },
      { categorySlugs: categorySlug },
      { category: categoryName },
    ],
  });
}
