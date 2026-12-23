import { cache } from "react";
import connectDB from "@/lib/db";
import InviteTemplate, { type IInviteTemplate } from "@/models/InviteTemplate";
import { inviteProductType } from "@/lib/invite-links";
import { INVITE_ALWAYS_CUSTOMISABLE, INVITE_DEFAULT_OFFER } from "@/lib/invite-offer-config";

/** Plain-JSON template for pages. finalFileKey is never read, so it can never reach the browser. */
export type InviteTemplateData = Omit<
  IInviteTemplate,
  "_id" | "finalFileKey" | "relatedTemplateIds" | "createdAt" | "updatedAt" | "saleEndsAt" | "media"
> & {
  id: string;
  relatedIds: string[];
  createdAt: string;
  updatedAt: string;
  saleEndsAt?: string;
  media: Omit<IInviteTemplate["media"], "uploadDate"> & { uploadDate: string };
};

/** The few fields a listing card needs. */
export type InviteCard = {
  slug: string;
  title: string;
  productType: string;
  shortDescription: string;
  theme: string;
  language: string;
  thumbnailUrl: string;
  thumbnailAlt: string;
  durationSeconds: number;
  price: number | null;
  salePrice: number | null;
  createdAt: string;
};

/**
 * Drafts are visible only on a developer's machine with E_INVITES_SHOW_DRAFTS=true,
 * to review a page before it is published. Production always filters on published.
 */
const showDrafts =
  process.env.NODE_ENV === "development" && process.env.E_INVITES_SHOW_DRAFTS === "true";
const visible = showDrafts ? {} : { published: true };

function serialize(doc: Record<string, unknown>): InviteTemplateData {
  const { _id, relatedTemplateIds, __v, ...rest } = doc;
  void __v;
  if (!rest.price) Object.assign(rest, INVITE_DEFAULT_OFFER);
  rest.customisableFields = [
    ...new Set([...((rest.customisableFields as string[]) ?? []), ...INVITE_ALWAYS_CUSTOMISABLE]),
  ];
  // An offer past its end date no longer counts anywhere: page, cards or structured data.
  if (rest.saleEndsAt && new Date(rest.saleEndsAt as Date | string).getTime() <= Date.now()) {
    delete rest.salePrice;
    delete rest.saleEndsAt;
  }
  return JSON.parse(
    JSON.stringify({
      ...rest,
      id: String(_id),
      relatedIds: ((relatedTemplateIds as unknown[]) ?? []).map(String),
    })
  );
}

export const getInviteTemplates = cache(async (): Promise<InviteTemplateData[]> => {
  await connectDB();
  const docs = await InviteTemplate.find(visible).select("-finalFileKey").sort({ serial: 1 }).lean();
  return (docs as unknown as Record<string, unknown>[]).map(serialize);
});

export async function getInviteTemplatesByCategory(slug: string) {
  return (await getInviteTemplates()).filter((t) => t.categorySlugs.includes(slug));
}

export async function getInviteTemplatesByReligion(slug: string) {
  return (await getInviteTemplates()).filter((t) => t.religionSlugs?.includes(slug));
}

export async function getInviteTemplateBySlug(slug: string) {
  return (await getInviteTemplates()).find((t) => t.slug === slug) ?? null;
}

/** Hand-picked related templates first, then others of the same main category. */
export async function getRelatedInviteTemplates(template: InviteTemplateData, limit = 8) {
  const others = (await getInviteTemplates()).filter((t) => t.id !== template.id);
  const picked = template.relatedIds
    .map((id) => others.find((t) => t.id === id))
    .filter((t): t is InviteTemplateData => !!t);
  const sameCategory = others.filter(
    (t) => !picked.includes(t) && t.categorySlugs[0] === template.categorySlugs[0]
  );
  return [...picked, ...sameCategory].slice(0, limit);
}

/** The price a buyer pays, or null while no real price is set. */
export function invitePrice(t: Pick<InviteTemplateData, "price" | "salePrice">): number | null {
  return t.salePrice || t.price || null;
}

export function toInviteCard(t: InviteTemplateData): InviteCard {
  return {
    slug: t.slug,
    title: t.title,
    productType: inviteProductType(t.categorySlugs),
    shortDescription: t.shortDescription,
    theme: t.theme ?? "",
    language: t.language,
    thumbnailUrl: t.media.thumbnailUrl,
    thumbnailAlt: t.media.thumbnailAlt,
    durationSeconds: t.media.durationSeconds,
    price: t.price ?? null,
    salePrice: t.salePrice ?? null,
    createdAt: t.createdAt,
  };
}

export const isInviteNoindex = (t: Pick<InviteTemplateData, "metaRobots">) =>
  !!t.metaRobots?.toLowerCase().includes("noindex");
