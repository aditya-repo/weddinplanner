import { brandText, SITE_NAME } from "@/lib/brand";

function extractTextFromContent(content: unknown): string {
  if (!content) return "";
  if (typeof content === "string") return content;
  const c = content as { type?: string; text?: string; content?: unknown[] };
  let text = "";
  if (c.type === "text" && c.text) text += c.text + " ";
  if (Array.isArray(c.content)) {
    for (const node of c.content) text += extractTextFromContent(node);
  }
  return text;
}

export function countWords(body: unknown): number {
  const text = extractTextFromContent(body);
  return text.trim().split(/\s+/).filter((w) => w.length > 0).length;
}

export function generateCanonicalUrl(slug: string, baseUrl: string): string {
  const site = baseUrl.replace(/\/$/, "");
  return `${site}/blog/${slug}`;
}

export function generateOpenGraphData(
  article: {
    seoTitle?: string;
    title: string;
    seoDescription?: string;
    excerpt?: string;
    description: string;
    ogImage?: string;
    coverImage?: string;
    slug: string;
    createdAt: string;
    updatedAt: string;
    author?: { name?: string };
  },
  baseUrl: string
): {
  title: string;
  description: string;
  url: string;
  type: string;
  image: string;
  siteName?: string;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
} {
  const site = baseUrl;
  const title = brandText(article.seoTitle || article.title);
  const description = brandText(article.seoDescription || article.excerpt || article.description || "").substring(0, 200);
  const image = article.ogImage || article.coverImage || "";
  return {
    title,
    description,
    siteName: SITE_NAME,
    url: generateCanonicalUrl(article.slug, site),
    type: "article",
    image: image.startsWith("http") ? image : `${site}${image}`,
    publishedTime: article.createdAt,
    modifiedTime: article.updatedAt,
    author: article.author?.name,
  };
}

export function generateTwitterCardData(
  article: {
    seoTitle?: string;
    title: string;
    seoDescription?: string;
    excerpt?: string;
    description: string;
    ogImage?: string;
    coverImage?: string;
    author?: { name?: string };
  },
  baseUrl: string
): { card: string; title: string; description: string; image?: string; creator?: string } {
  const site = baseUrl;
  const title = (article.seoTitle || article.title).substring(0, 70);
  const description = (article.seoDescription || article.excerpt || article.description || "").substring(0, 200);
  const image = article.ogImage || article.coverImage;
  return {
    card: "summary_large_image",
    title,
    description,
    image: image ? (image.startsWith("http") ? image : `${site}${image}`) : undefined,
    creator: article.author?.name ? `@${article.author.name.replace(/\s+/g, "")}` : undefined,
  };
}

export function generateStructuredData(
  article: {
    slug: string;
    title: string;
    seoDescription?: string;
    description: string;
    createdAt: string;
    updatedAt: string;
    ogImage?: string;
    coverImage?: string;
    coverImageDimensions?: { width: number; height: number };
    author?: { name?: string; profileImage?: string; bio?: string };
    keywords?: string[];
    readingTime?: number;
    category?: string;
    categoryData?: { name?: string };
  },
  baseUrl: string
): Record<string, unknown> {
  const site = baseUrl.replace(/\/$/, "");
  const image = article.ogImage || article.coverImage;
  const imageUrl = image ? (image.startsWith("http") ? image : `${site}${image}`) : undefined;
  const canonicalUrl = generateCanonicalUrl(article.slug, site);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.seoDescription || article.description,
    datePublished: article.createdAt,
    dateModified: article.updatedAt,
    url: canonicalUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };
  const section = article.categoryData?.name || article.category;
  if (section) {
    (data as Record<string, unknown>).articleSection = section;
  }
  if (imageUrl) {
    (data as Record<string, unknown>).image = {
      "@type": "ImageObject",
      url: imageUrl,
      ...(article.coverImageDimensions && {
        width: article.coverImageDimensions.width,
        height: article.coverImageDimensions.height,
      }),
    };
  }
  if (article.author?.name) {
    (data as Record<string, unknown>).author = {
      "@type": "Person",
      name: article.author.name,
      ...(article.author.profileImage && { image: article.author.profileImage }),
      ...(article.author.bio && { description: article.author.bio }),
    };
  }
  if (article.keywords?.length) (data as Record<string, unknown>).keywords = article.keywords.join(", ");
  if (article.readingTime) (data as Record<string, unknown>).timeRequired = `PT${article.readingTime}M`;
  return data;
}
