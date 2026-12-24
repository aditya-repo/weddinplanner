export type MuhuratArticleMeta = {
  author: string;
  publishedAt: string;
  modifiedAt: string;
  readingTimeMinutes: number;
};

export const MUHURAT_PUBLISH_DATES = {
  hub: "2026-07-25T10:00:00+05:30",
  year2026: "2026-07-26T10:00:00+05:30",
  november2026: "2026-07-27T10:00:00+05:30",
  december2026: "2026-07-28T10:00:00+05:30",
  year2027: "2026-12-23T10:00:00+05:30",
} as const;

export function formatArticleDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function buildArticleJsonLd(options: {
  title: string;
  description: string;
  url: string;
  siteUrl: string;
  imageUrl?: string;
  imageAlt?: string;
  meta: MuhuratArticleMeta;
  keywords?: string[];
}) {
  const { title, description, url, siteUrl, imageUrl, imageAlt, meta, keywords } =
    options;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    ...(imageUrl
      ? {
          image: {
            "@type": "ImageObject",
            url: imageUrl,
            description: imageAlt || title,
          },
        }
      : {}),
    datePublished: meta.publishedAt,
    dateModified: meta.modifiedAt,
    author: {
      "@type": "Person",
      name: meta.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Weddin Planner",
      url: siteUrl,
    },
    timeRequired: `PT${meta.readingTimeMinutes}M`,
    inLanguage: "en-IN",
    ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
  };
}
