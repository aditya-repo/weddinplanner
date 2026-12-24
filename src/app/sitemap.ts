import type { MetadataRoute } from "next";
import connectDB from "@/lib/db";
import Article from "@/models/Article";
import Category from "@/models/Category";
import WeddingCultureArticle from "@/models/WeddingCultureArticle";
import WeddingCultureParentPage from "@/models/WeddingCultureParentPage";
import { BIODATA_MAKER_PATH, KUNDLI_MATCHING_PATH, MANGAL_DOSHA_PATH, MUHURAT_BASE_PATH, muhuratMonthPath, muhuratMonths2027, NAKSHATRA_CALCULATOR_PATH, RASHI_CALCULATOR_PATH, WEDDING_DATE_FINDER_PATH } from "@/lib/muhurat-links";
import { MUHURAT_PUBLISH_DATES } from "@/lib/muhurat-article-meta";
import { getStaticSiteUrl } from "@/lib/site-config";
import { INVITES_BASE_PATH, inviteCategories, inviteCategoryPath, inviteReligionPath, inviteReligions, inviteTemplatePath } from "@/lib/invite-links";
import { getInviteTemplates, isInviteNoindex, type InviteTemplateData } from "@/lib/invites";
import { inviteHreflang, inviteUrl } from "@/lib/invite-seo-utils";
import { getInviteVersionLinks } from "@/lib/invite-versions";
import { VENDORS_PATH, vendorCategories } from "@/lib/vendor-categories";
import { getLiveVendorSlugs } from "@/lib/vendors";

/** Rebuilt at most once an hour, so new articles appear without a deploy. */
export const revalidate = 3600;

type ChangeFrequency = MetadataRoute.Sitemap[number]["changeFrequency"];
type Entry = {
  path: string;
  lastModified?: Date | string;
  changeFrequency: ChangeFrequency;
  priority: number;
};

type Doc = Record<string, unknown>;

const isNoindex = (robots?: unknown) =>
  typeof robots === "string" && robots.toLowerCase().includes("noindex");

const latest = (dates: unknown[]): Date | undefined => {
  const times = dates
    .map((d) => (d ? new Date(d as string).getTime() : NaN))
    .filter((t) => !Number.isNaN(t));
  return times.length ? new Date(Math.max(...times)) : undefined;
};

/**
 * Pages that are indexable. Left out on purpose: /coming-soon/*, the
 * placeholder shopping topics, and the noindex 2028 muhurat page. Vendor pages
 * are added below, once their category has a verified vendor.
 */
const STATIC_ENTRIES: Entry[] = [
  { path: "/", changeFrequency: "daily", priority: 1 },
  { path: MUHURAT_BASE_PATH, lastModified: MUHURAT_PUBLISH_DATES.hub, changeFrequency: "weekly", priority: 0.9 },
  { path: `${MUHURAT_BASE_PATH}/2026`, lastModified: MUHURAT_PUBLISH_DATES.year2026, changeFrequency: "weekly", priority: 0.9 },
  { path: muhuratMonthPath(2026, "november"), lastModified: MUHURAT_PUBLISH_DATES.november2026, changeFrequency: "monthly", priority: 0.8 },
  { path: muhuratMonthPath(2026, "december"), lastModified: MUHURAT_PUBLISH_DATES.december2026, changeFrequency: "monthly", priority: 0.8 },
  { path: `${MUHURAT_BASE_PATH}/2027`, lastModified: MUHURAT_PUBLISH_DATES.year2027, changeFrequency: "weekly", priority: 0.9 },
  ...muhuratMonths2027.map((month): Entry => ({
    path: muhuratMonthPath(2027, month.slug),
    lastModified: MUHURAT_PUBLISH_DATES.year2027,
    changeFrequency: "monthly",
    priority: 0.8,
  })),
  { path: KUNDLI_MATCHING_PATH, lastModified: "2026-12-23T10:00:00+05:30", changeFrequency: "monthly", priority: 0.9 },
  { path: WEDDING_DATE_FINDER_PATH, lastModified: "2026-12-23T10:00:00+05:30", changeFrequency: "monthly", priority: 0.9 },
  { path: BIODATA_MAKER_PATH, lastModified: "2026-12-24T20:00:00+05:30", changeFrequency: "monthly", priority: 0.9 },
  ...[MANGAL_DOSHA_PATH, RASHI_CALCULATOR_PATH, NAKSHATRA_CALCULATOR_PATH].map((path): Entry => ({
    path,
    lastModified: "2026-12-24T21:00:00+05:30",
    changeFrequency: "monthly",
    priority: 0.8,
  })),
  { path: "/shopping-guide", changeFrequency: "weekly", priority: 0.7 },
  { path: "/about-us", changeFrequency: "yearly", priority: 0.3 },
  { path: "/contact-us", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.2 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.2 },
  { path: "/cancellation-policy", changeFrequency: "yearly", priority: 0.2 },
];

async function getDatabaseEntries(): Promise<Entry[]> {
  await connectDB();

  const [cultureHub, culturePages, articles, categories] = await Promise.all([
    WeddingCultureParentPage.findOne().select("updatedAt").lean() as Promise<Doc | null>,
    WeddingCultureArticle.find({ published: true }).select("slug updatedAt").lean() as Promise<Doc[]>,
    Article.find({ published: true })
      .select("slug updatedAt metaRobots category categoryId categoryIds categorySlugs")
      .sort({ updatedAt: -1 })
      .lean() as Promise<Doc[]>,
    Category.find().select("_id name slug updatedAt metaRobots priority changeFrequency").lean() as Promise<Doc[]>,
  ]);

  const entries: Entry[] = [];

  // Wedding culture: the hub and every published state/religion/ritual page.
  entries.push({
    path: "/wedding-culture",
    lastModified: latest([cultureHub?.updatedAt, ...culturePages.map((p) => p.updatedAt)]),
    changeFrequency: "weekly",
    priority: 0.9,
  });
  for (const page of culturePages) {
    entries.push({
      path: `/wedding-culture/${page.slug}`,
      lastModified: page.updatedAt as Date,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  // Blog: the index, every indexable published post.
  const indexable = articles.filter((a) => !isNoindex(a.metaRobots));
  entries.push({
    path: "/blog",
    lastModified: latest(indexable.map((a) => a.updatedAt)),
    changeFrequency: "daily",
    priority: 0.8,
  });
  for (const article of indexable) {
    entries.push({
      path: `/blog/${article.slug}`,
      lastModified: article.updatedAt as Date,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // Blog categories that have at least one published post (empty ones are thin pages).
  // Same match as getArticlesInCategory(), so the sitemap agrees with the page's robots tag.
  for (const category of categories) {
    const postDates = articles
      .filter(
        (a) =>
          [a.categoryId, ...((a.categoryIds as unknown[]) ?? [])].some((id) => String(id) === String(category._id)) ||
          ((a.categorySlugs as string[]) ?? []).includes(category.slug as string) ||
          a.category === category.name
      )
      .map((a) => a.updatedAt);
    if (!postDates.length || isNoindex(category.metaRobots)) continue;
    entries.push({
      path: `/blog/${category.slug}`, // the category page lives at /blog/<slug>
      lastModified: latest([category.updatedAt, ...postDates]),
      changeFrequency: (category.changeFrequency as ChangeFrequency) ?? "weekly",
      priority: typeof category.priority === "number" ? category.priority : 0.5,
    });
  }

  return entries;
}

/** E-invites use their own fixed canonical host, so their URLs are built separately. */
async function getInviteEntries(): Promise<MetadataRoute.Sitemap> {
  const templates = (await getInviteTemplates()).filter((t) => !isInviteNoindex(t));
  const versions = (await getInviteVersionLinks()).filter((v) => templates.some((t) => t.serial === v.serial));
  const listing = (path: string, items: InviteTemplateData[], priority: number) =>
    items.length
      ? [{ url: inviteUrl(path), lastModified: latest(items.map((t) => t.updatedAt)), changeFrequency: "weekly" as const, priority }]
      : [];
  return [
    ...listing(INVITES_BASE_PATH, templates, 0.9),
    ...inviteCategories.flatMap((c) =>
      listing(inviteCategoryPath(c.slug), templates.filter((t) => t.categorySlugs.includes(c.slug)), 0.8)
    ),
    ...inviteReligions.flatMap((r) =>
      listing(inviteReligionPath(r.slug), templates.filter((t) => t.religionSlugs?.includes(r.slug)), 0.7)
    ),
    ...templates.filter((t) => t.path === inviteTemplatePath(t.slug)).map((t) => ({
      url: inviteUrl(t.path),
      lastModified: new Date(t.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...versions.map((v) => ({
      url: inviteUrl(v.path),
      lastModified: new Date(v.updatedAt),
      changeFrequency: "monthly" as const,
      priority: v.language === "en" ? 0.7 : 0.6,
      alternates: { languages: inviteHreflang(versions.filter((o) => o.serial === v.serial)) },
    })),
  ];
}

/** Vendor pages stay out (and noindex) until there is something to list on them. */
async function getVendorEntries(): Promise<Entry[]> {
  const live = await getLiveVendorSlugs();
  if (!live.length) return [];
  return [VENDORS_PATH, ...vendorCategories.filter((c) => live.includes(c.slug)).map((c) => c.path)].map((path) => ({
    path,
    changeFrequency: "daily",
    priority: 0.7,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getStaticSiteUrl();

  let dbEntries: Entry[] = [];
  let inviteEntries: MetadataRoute.Sitemap = [];
  let vendorEntries: Entry[] = [];
  try {
    [dbEntries, inviteEntries, vendorEntries] = await Promise.all([
      getDatabaseEntries(),
      getInviteEntries(),
      getVendorEntries(),
    ]);
  } catch (error) {
    // Still serve the fixed pages if the database is unreachable.
    console.error("[sitemap] failed to load database entries", error);
  }

  const siteEntries = [...STATIC_ENTRIES, ...dbEntries, ...vendorEntries].map((entry) => ({
    url: `${siteUrl}${entry.path}`,
    ...(entry.lastModified ? { lastModified: new Date(entry.lastModified) } : {}),
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
  return [...siteEntries, ...inviteEntries];
}
