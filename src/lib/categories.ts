import connectDB from "@/lib/db";
import Category from "@/models/Category";
import Article from "@/models/Article";
import type { ICategory } from "@/models/Category";
import { getArticles } from "@/lib/articles";
import type { ArticleType } from "@/lib/articles";

export type CategoryType = {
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
  coverImageDimensions?: { width: number; height: number };
  ogImage?: string;
  priority?: number;
  changeFrequency?: string;
  articleCount?: number;
  createdAt: string;
  updatedAt: string;
};

function toCategoryType(doc: ICategory & { _id: unknown }, articleCount?: number): CategoryType {
  return {
    id: String(doc._id),
    name: doc.name,
    slug: doc.slug,
    description: doc.description,
    seoTitle: doc.seoTitle,
    seoDescription: doc.seoDescription,
    metaKeywords: doc.metaKeywords,
    focusKeyword: doc.focusKeyword,
    metaRobots: doc.metaRobots,
    coverImage: doc.coverImage,
    coverImageAlt: doc.coverImageAlt,
    coverImageDimensions: doc.coverImageDimensions,
    ogImage: doc.ogImage,
    priority: doc.priority,
    changeFrequency: doc.changeFrequency,
    articleCount,
    createdAt: doc.createdAt?.toISOString?.() ?? "",
    updatedAt: doc.updatedAt?.toISOString?.() ?? "",
  };
}

export async function getCategories(): Promise<CategoryType[]> {
  await connectDB();
  const categories = await Category.find().sort({ name: 1 }).lean();
  const withCounts = await Promise.all(
    categories.map(async (cat) => {
      const count = await Article.countDocuments({
        $or: [{ categoryId: cat._id }, { category: cat.name }, { categoryIds: cat._id }],
        published: true,
      });
      return toCategoryType(cat as ICategory & { _id: unknown }, count);
    })
  );
  return withCounts;
}

export async function getCategoryById(id: string): Promise<CategoryType | null> {
  await connectDB();
  const category = await Category.findById(id).lean();
  if (!category) return null;
  const count = await Article.countDocuments({
    $or: [{ categoryId: category._id }, { categoryIds: category._id }, { category: (category as ICategory).name }],
    published: true,
  });
  return toCategoryType(category as ICategory & { _id: unknown }, count);
}

export async function getCategoryBySlug(slug: string): Promise<CategoryType | null> {
  await connectDB();
  const category = await Category.findOne({ slug }).lean();
  if (!category) return null;
  const count = await Article.countDocuments({
    $or: [{ categoryId: category._id }, { categoryIds: category._id }, { categorySlugs: slug }, { category: (category as ICategory).name }],
    published: true,
  });
  return toCategoryType(category as ICategory & { _id: unknown }, count);
}

function belongsToCategory(article: ArticleType, categoryId: string, slug: string): boolean {
  if (article.categoryIds?.includes(categoryId)) return true;
  if (article.categorySlugs?.some((s) => s.toLowerCase() === slug.toLowerCase())) return true;
  if (article.categoriesData?.some((c) => c.id === categoryId || c.slug?.toLowerCase() === slug.toLowerCase())) return true;
  if (article.categoryId === categoryId) return true;
  if (article.categorySlug?.toLowerCase() === slug.toLowerCase()) return true;
  if (article.category?.toLowerCase() === slug.toLowerCase()) return true;
  return false;
}

export type CategoryPageArticle = {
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

export type CategoryPageData = {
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
  articles: CategoryPageArticle[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalArticles: number;
    articlesPerPage: number;
  };
};

const baseUrl = () => process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3030";

/** Use from server components instead of fetching /api/categories/[slug] */
export async function getCategoryPageData(
  slug: string,
  page: number = 1,
  limit: number = 10
): Promise<CategoryPageData | null> {
  const category = await getCategoryBySlug(slug);
  if (!category) return null;

  const siteUrl = baseUrl();
  const allArticles = await getArticles(true);
  const categoryArticles = allArticles
    .filter((a) => belongsToCategory(a, category.id, slug))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const totalArticles = categoryArticles.length;
  const totalPages = Math.ceil(totalArticles / limit) || 1;
  const start = (page - 1) * limit;
  const paginated = categoryArticles.slice(start, start + limit);

  const articles: CategoryPageArticle[] = paginated.map((a) => ({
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

  return {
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
      articlesPerPage: limit,
    },
  };
}
