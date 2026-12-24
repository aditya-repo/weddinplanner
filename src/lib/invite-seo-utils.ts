import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/brand";
import {
  INVITES_BASE_PATH,
  formatInr,
  getInviteCategory,
  inviteCategoryPath,
  inviteLanguageName,
  inviteProductType,
  inviteTemplatePath,
  type InviteGroup,
} from "@/lib/invite-links";
import { invitePrice, type InviteTemplateData } from "@/lib/invites";
import type { InviteVersionData, InviteVersionLink } from "@/lib/invite-versions";

/** Canonical host of the e-invites pages. Fixed on purpose: never taken from the request. */
export const INVITE_SITE_URL = "https://weddinplanner.com";
/** Shown on the share images. */
export const INVITE_BRAND = "weddinplanner.com";

export const inviteUrl = (path: string) => `${INVITE_SITE_URL}${path}`;

/** 89 -> "PT1M29S" */
export function isoDuration(seconds: number): string {
  const total = Math.round(seconds);
  return `PT${Math.floor(total / 60)}M${total % 60}S`;
}

/** ISO 8601 in Indian time, e.g. 2026-12-23T21:45:00+05:30 */
export function toIstIso(date: string | Date): string {
  const shifted = new Date(new Date(date).getTime() + 5.5 * 60 * 60 * 1000);
  return `${shifted.toISOString().slice(0, 19)}+05:30`;
}

/** JSON for a <script> tag; "<" is escaped so content can never close the tag. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

export function generateInviteMetadata(t: InviteTemplateData): Metadata {
  const title = t.seoTitle || `${t.title} ${inviteProductType(t.categorySlugs)}`;
  const description = t.seoDescription || t.shortDescription;
  const canonical = inviteUrl(inviteTemplatePath(t.slug));
  return {
    title,
    description,
    keywords: t.keywords?.length ? t.keywords : undefined,
    robots: t.metaRobots || "index, follow",
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: "video.other",
      // The 1200x630 share image comes from opengraph-image.tsx.
      videos: [
        { url: t.media.previewVideoUrl, type: "video/mp4", width: t.media.width, height: t.media.height },
      ],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Google reads only two-letter codes in hreflang, so Bhojpuri and Maithili are left out. */
export function inviteHreflang(versions: InviteVersionLink[]): Record<string, string> {
  const pairs = versions.filter((v) => v.language.length === 2).map((v) => [v.language, inviteUrl(v.path)]);
  const english = versions.find((v) => v.language === "en");
  return Object.fromEntries([...pairs, ...(english ? [["x-default", inviteUrl(english.path)]] : [])]);
}

/** One language version of a template. */
export function generateInviteVersionMetadata(v: InviteVersionData, versions: InviteVersionLink[]): Metadata {
  const { seoTitle: title, seoDescription: description, media } = v;
  const canonical = inviteUrl(v.path);
  return {
    title,
    description,
    keywords: v.keywords,
    robots: "index, follow",
    alternates: { canonical, languages: inviteHreflang(versions) },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: "video.other",
      locale: `${v.language}_IN`,
      videos: [{ url: media.previewVideoUrl, type: "video/mp4", width: media.width, height: media.height }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Listing pages. Filter and sort query strings share this canonical. */
export function generateInviteListMetadata(
  group: Pick<InviteGroup, "title" | "seoTitle" | "description">,
  path: string,
  templates: InviteTemplateData[]
): Metadata {
  const title = group.seoTitle ?? `${group.title} | ${SITE_NAME}`;
  const prices = templates.map(invitePrice).filter((p): p is number => !!p);
  // Taken from the live price, so it changes by itself when an offer ends.
  const description = prices.length ? `${group.description} From ${formatInr(Math.min(...prices))}.` : group.description;
  const canonical = inviteUrl(path);
  return {
    title,
    description,
    robots: templates.length ? "index, follow" : "noindex, follow",
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

type Crumb = { name: string; path?: string };

function breadcrumbList(crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      ...(c.path ? { item: inviteUrl(c.path) } : {}),
    })),
  };
}

/** FAQs that are visible on the same page. */
export function faqPage(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/**
 * Product (only once there is a real price), VideoObject and BreadcrumbList.
 * With `version` it describes that language's page; price and format stay the template's.
 */
export function generateInviteStructuredData(t: InviteTemplateData, version?: InviteVersionData): Record<string, unknown> {
  const url = inviteUrl(version?.path ?? inviteTemplatePath(t.slug));
  const name = version?.h1 ?? `${t.title} ${inviteProductType(t.categorySlugs)}`;
  const description = version?.seoDescription ?? (t.seoDescription || t.shortDescription);
  const media = version?.media ?? t.media;
  const faqs = version?.faqs ?? t.faqs;
  const price = invitePrice(t);
  const category = getInviteCategory(t.categorySlugs[0]);
  const d = t.delivery;

  const properties = [
    d?.format && d.resolution && d.aspectRatio
      ? { name: "Format", value: `${d.format}, ${d.resolution} (${d.aspectRatio})` }
      : null,
    { name: "Duration", value: `${Math.round(media.durationSeconds)} seconds` },
    t.theme ? { name: "Theme", value: t.theme } : null,
    { name: "Sample languages", value: t.sampleLanguages.map(inviteLanguageName).join(", ") },
  ].filter((p) => p !== null);

  const graph: Record<string, unknown>[] = [];
  if (price) {
    graph.push({
      "@type": "Product",
      "@id": `${url}#product`,
      name,
      description,
      url,
      image: [media.thumbnailUrl],
      sku: t.templateId,
      category: "Digital Wedding Invitation Video",
      brand: { "@type": "Brand", name: SITE_NAME },
      subjectOf: { "@id": `${url}#video` },
      additionalProperty: properties.map((p) => ({ "@type": "PropertyValue", ...p })),
      offers: {
        "@type": "Offer",
        url,
        price,
        priceCurrency: t.currency || "INR",
        ...(t.salePrice && t.saleEndsAt ? { priceValidUntil: toIstIso(t.saleEndsAt) } : {}),
        ...(t.availability ? { availability: `https://schema.org/${t.availability}` } : {}),
        seller: { "@type": "Organization", name: SITE_NAME, url: INVITE_SITE_URL },
      },
    });
  }
  graph.push({
    "@type": "VideoObject",
    "@id": `${url}#video`,
    name: version ? name : `${t.title} - ${inviteProductType(t.categorySlugs)} sample`,
    description: version ? description : t.shortDescription,
    thumbnailUrl: [media.thumbnailUrl],
    uploadDate: toIstIso(media.uploadDate),
    duration: isoDuration(media.durationSeconds),
    contentUrl: media.previewVideoUrl,
    inLanguage: version?.language ?? t.language,
    width: media.width,
    height: media.height,
  });
  graph.push(
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "E-Invites", path: INVITES_BASE_PATH },
      ...(category ? [{ name: category.name, path: inviteCategoryPath(category.slug) }] : []),
      { name: version?.title ?? t.title },
    ])
  );
  if (faqs?.length) graph.push(faqPage(faqs));
  return { "@context": "https://schema.org", "@graph": graph };
}

/** CollectionPage with its templates, plus breadcrumbs. */
export function generateInviteListStructuredData(
  group: Pick<InviteGroup, "title" | "description">,
  path: string,
  templates: InviteTemplateData[],
  crumbName?: string,
  faqs: { question: string; answer: string }[] = []
): Record<string, unknown> {
  const url = inviteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: group.title,
        description: group.description,
        ...(templates.length
          ? {
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: templates.length,
                itemListElement: templates.map((t, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: t.title,
                  url: inviteUrl(t.path),
                })),
              },
            }
          : {}),
      },
      breadcrumbList([
        { name: "Home", path: "/" },
        crumbName ? { name: "E-Invites", path: INVITES_BASE_PATH } : { name: "E-Invites" },
        ...(crumbName ? [{ name: crumbName }] : []),
      ]),
      ...(faqs.length ? [faqPage(faqs)] : []),
    ],
  };
}

