import type { Metadata } from "next";
import { INVITE_SITE_URL } from "@/lib/invite-seo-utils";
import { getLiveVendorSlugsSafe, type VendorQuery } from "@/lib/vendors";
import { VENDORS_PATH, vendorHub, type VendorCategory } from "@/lib/vendor-categories";

type SearchParams = Record<string, string | string[] | undefined>;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim().slice(0, 80) || undefined;

export function parseVendorQuery(params: SearchParams): VendorQuery {
  const page = Number.parseInt(one(params.page) ?? "1", 10);
  return {
    q: one(params.q),
    city: one(params.city),
    sort: one(params.sort) === "name" ? "name" : "newest",
    page: page > 1 && page <= 1000 ? page : 1,
  };
}

function build(title: string, description: string, path: string, index: boolean): Metadata {
  const url = `${INVITE_SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: index ? "index, follow" : "noindex, follow",
    openGraph: { title, description, url, siteName: "Weddin Planner", type: "website" },
    twitter: { card: "summary", title, description },
  };
}

/** Indexable only when the category has verified vendors and no filter is applied. */
export async function vendorCategoryMetadata(category: VendorCategory, query: VendorQuery): Promise<Metadata> {
  const live = (await getLiveVendorSlugsSafe()).includes(category.slug);
  const filtered = !!(query.q || query.city || query.sort === "name");
  const page = live && !filtered && query.page && query.page > 1 ? `?page=${query.page}` : "";
  return build(category.seoTitle, category.seoDescription, `${category.path}${page}`, live && !filtered);
}

export async function vendorHubMetadata(): Promise<Metadata> {
  const live = (await getLiveVendorSlugsSafe()).length > 0;
  return build(vendorHub.seoTitle, vendorHub.seoDescription, VENDORS_PATH, live);
}
