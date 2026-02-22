import connectDB from "@/lib/db";
import Category from "@/models/Category";
import Article from "@/models/Article";
import type { ICategory } from "@/models/Category";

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
