import { cache } from "react";
import connectDB from "@/lib/db";
import InviteTemplate, { type IInviteTemplate } from "@/models/InviteTemplate";
import { compareInviteLanguages, inviteProductType, inviteTemplatePath } from "@/lib/invite-links";
import { getInviteVersionLinks, type InviteVersionLink } from "@/lib/invite-versions";
import { INVITE_ALWAYS_CUSTOMISABLE, INVITE_DEFAULT_OFFER, INVITE_ORDER_LANGUAGES } from "@/lib/invite-offer-config";

/** Plain-JSON template for pages. finalFileKey is never read, so it can never reach the browser. */
export type InviteTemplateData = Omit<
  IInviteTemplate,
  "_id" | "finalFileKey" | "relatedTemplateIds" | "createdAt" | "updatedAt" | "saleEndsAt" | "media"
> & {
  id: string;
  /** Languages that have a sample video. */
  sampleLanguages: string[];
  relatedIds: string[];
  createdAt: string;
  updatedAt: string;
  saleEndsAt?: string;
  media: Omit<IInviteTemplate["media"], "uploadDate"> & { uploadDate: string };
  /** Where the design opens: its English version, or its own page while there is none. */
  path: string;
  /** Thumbnail and length of the page at `path`. */
  defaultMedia: Pick<IInviteTemplate["media"], "thumbnailUrl" | "thumbnailAlt" | "durationSeconds">;
};

/** The few fields a listing card needs. */
export type InviteCard = {
  slug: string;
  path: string;
  title: string;
  productType: string;
  shortDescription: string;
  theme: string;
  /** Languages that have a sample video. */
  sampleLanguages: string[];
  /** Every language the design can be ordered in. */
  languages: string[];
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

function serialize(doc: Record<string, unknown>, versions: InviteVersionLink[]): InviteTemplateData {
  const english = versions.find((v) => v.language === "en");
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
      sampleLanguages: versions.length ? versions.map((v) => v.language) : [rest.language],
      path: english?.path ?? inviteTemplatePath(rest.slug as string),
      defaultMedia: english?.media ?? rest.media,
      relatedIds: ((relatedTemplateIds as unknown[]) ?? []).map(String),
    })
  );
}

export const getInviteTemplates = cache(async (): Promise<InviteTemplateData[]> => {
  await connectDB();
  const [docs, versions] = await Promise.all([
    InviteTemplate.find(visible).select("-finalFileKey").sort({ serial: 1 }).lean(),
    getInviteVersionLinks(),
  ]);
  return (docs as unknown as Record<string, unknown>[]).map((doc) =>
    serialize(doc, versions.filter((v) => v.serial === doc.serial))
  );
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

export async function getInviteTemplateBySerial(serial: string) {
  return (await getInviteTemplates()).find((t) => t.serial === serial) ?? null;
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
    path: t.path,
    title: t.title,
    productType: inviteProductType(t.categorySlugs),
    shortDescription: t.shortDescription,
    theme: t.theme ?? "",
    sampleLanguages: t.sampleLanguages,
    languages: [...new Set([...INVITE_ORDER_LANGUAGES, ...t.sampleLanguages])].sort(compareInviteLanguages),
    thumbnailUrl: t.defaultMedia.thumbnailUrl,
    thumbnailAlt: t.defaultMedia.thumbnailAlt,
    durationSeconds: t.defaultMedia.durationSeconds,
    price: t.price ?? null,
    salePrice: t.salePrice ?? null,
    createdAt: t.createdAt,
  };
}

export const isInviteNoindex = (t: Pick<InviteTemplateData, "metaRobots">) =>
  !!t.metaRobots?.toLowerCase().includes("noindex");
