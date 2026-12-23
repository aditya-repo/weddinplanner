import { cache } from "react";
import connectDB from "@/lib/db";
import WeddingCultureParentPage from "@/models/WeddingCultureParentPage";
import WeddingCultureArticle from "@/models/WeddingCultureArticle";
import {
  resolveWeddingCultureMenu,
  type WeddingCultureMenu,
  type WeddingCulturePageSummary,
} from "@/lib/wedding-culture-megamenu";

export type WeddingCultureParentFAQ = { question: string; answer: string };
export type WeddingCultureParentPageType = {
  role: "parent";
  title: string;
  description?: string;
  coverImage?: string;
  coverImageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  body: unknown;
  htmlContent?: string;
  excerpt?: string;
  faqs?: WeddingCultureParentFAQ[];
  createdAt: string;
  updatedAt: string;
};

export type WeddingCultureArticleType = {
  title: string;
  slug: string;
  description: string;
  category?: string;
  subCategory?: string;
  coverImage?: string;
  coverImageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  body: unknown;
  htmlContent?: string;
  excerpt?: string;
  published: boolean;
  author?: { name: string; bio?: string; profileImage?: string };
  faqs?: { question: string; answer: string }[];
  createdAt: string;
  updatedAt: string;
};

function toParentPageType(doc: Record<string, unknown>): WeddingCultureParentPageType {
  return {
    role: "parent",
    title: doc.title as string,
    description: doc.description as string | undefined,
    coverImage: doc.coverImage as string | undefined,
    coverImageAlt: doc.coverImageAlt as string | undefined,
    seoTitle: doc.seoTitle as string | undefined,
    seoDescription: doc.seoDescription as string | undefined,
    body: doc.body,
    htmlContent: doc.htmlContent as string | undefined,
    excerpt: doc.excerpt as string | undefined,
    faqs: doc.faqs as WeddingCultureParentFAQ[] | undefined,
    createdAt: (doc.createdAt as Date)?.toISOString?.() ?? "",
    updatedAt: (doc.updatedAt as Date)?.toISOString?.() ?? "",
  };
}

function toArticleType(doc: Record<string, unknown>): WeddingCultureArticleType {
  return {
    title: doc.title as string,
    slug: doc.slug as string,
    description: doc.description as string,
    category: doc.category as string | undefined,
    subCategory: doc.subCategory as string | undefined,
    coverImage: doc.coverImage as string | undefined,
    coverImageAlt: doc.coverImageAlt as string | undefined,
    seoTitle: doc.seoTitle as string | undefined,
    seoDescription: doc.seoDescription as string | undefined,
    body: doc.body,
    htmlContent: doc.htmlContent as string | undefined,
    excerpt: doc.excerpt as string | undefined,
    published: Boolean(doc.published),
    author: doc.author as WeddingCultureArticleType["author"],
    faqs: doc.faqs as WeddingCultureArticleType["faqs"],
    createdAt: (doc.createdAt as Date)?.toISOString?.() ?? "",
    updatedAt: (doc.updatedAt as Date)?.toISOString?.() ?? "",
  };
}

async function getWeddingCultureParentPageImpl(): Promise<WeddingCultureParentPageType | null> {
  await connectDB();
  const page = await WeddingCultureParentPage.findOne({ role: "parent" }).lean();
  if (!page) return null;
  return toParentPageType(page as Record<string, unknown>);
}

export const getWeddingCultureParentPage = cache(getWeddingCultureParentPageImpl);

async function getWeddingCultureArticleBySlugImpl(
  slug: string
): Promise<WeddingCultureArticleType | null> {
  await connectDB();
  const article = await WeddingCultureArticle.findOne({ slug, published: true }).lean();
  if (!article) return null;
  return toArticleType(article as Record<string, unknown>);
}

export const getWeddingCultureArticleBySlug = cache(getWeddingCultureArticleBySlugImpl);

async function getPublishedWeddingCulturePagesImpl(): Promise<WeddingCulturePageSummary[]> {
  try {
    await connectDB();
    const docs = await WeddingCultureArticle.find({ published: true })
      .select("title slug category subCategory")
      .sort({ title: 1 })
      .lean();
    return (docs as Record<string, unknown>[]).map((d) => ({
      title: d.title as string,
      slug: d.slug as string,
      category: d.category as string | undefined,
      subCategory: d.subCategory as string | undefined,
    }));
  } catch (error) {
    console.error("[wedding-culture] failed to load published pages", error);
    return [];
  }
}

/** Title, slug, category and subCategory of every published culture page. */
export const getPublishedWeddingCulturePages = cache(getPublishedWeddingCulturePagesImpl);

/** Culture menu with links only for pages that are published. */
export const getWeddingCultureMenu = cache(async (): Promise<WeddingCultureMenu> => {
  return resolveWeddingCultureMenu(await getPublishedWeddingCulturePages());
});

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Related culture pages for an article, most relevant first:
 * 1. pages whose state, religion or ritual is named in this article's text
 *    (so a state page links to the rituals it describes, and a ritual page to its states);
 * 2. other pages in the same group (region, religion or rituals).
 */
export async function getRelatedWeddingCulturePages(
  article: WeddingCultureArticleType,
  limit = 8
): Promise<WeddingCulturePageSummary[]> {
  const pages = (await getPublishedWeddingCulturePages()).filter((p) => p.slug !== article.slug);
  const text = (article.htmlContent ?? "").replace(/<[^>]+>/g, " ");

  const mentioned = pages.filter((p) => {
    const name = p.subCategory?.trim();
    return name ? new RegExp(`\\b${escapeRegExp(name)}\\b`, "i").test(text) : false;
  });
  const sameGroup = pages.filter(
    (p) => article.category && p.category === article.category && !mentioned.includes(p)
  );

  return [...mentioned, ...sameGroup].slice(0, limit);
}

/** Wedding culture articles featured on the home page, in this order. */
const HOME_CULTURE_SLUGS = ["punjab", "rajasthan", "maharashtra", "west-bengal", "tamil-nadu"];

export async function getHomeCultureArticles() {
  await connectDB();
  const docs = await WeddingCultureArticle.find({ published: true, slug: { $in: HOME_CULTURE_SLUGS } })
    .select("title slug description excerpt coverImage coverImageAlt createdAt")
    .lean();
  return docs
    .map((doc) => ({
      id: String(doc._id),
      title: doc.title,
      slug: doc.slug,
      description: doc.excerpt || doc.description || "",
      coverImage: doc.coverImage || undefined,
      coverImageAlt: doc.coverImageAlt || undefined,
      createdAt: new Date(doc.createdAt).toISOString(),
    }))
    .sort((a, b) => HOME_CULTURE_SLUGS.indexOf(a.slug) - HOME_CULTURE_SLUGS.indexOf(b.slug));
}
