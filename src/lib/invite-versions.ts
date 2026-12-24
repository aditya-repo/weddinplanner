import { cache } from "react";
import connectDB from "@/lib/db";
import InviteVersion, { type IInviteVersion } from "@/models/InviteVersion";
import { compareInviteLanguages, inviteVersionPath } from "@/lib/invite-links";

type Plain<T extends keyof IInviteVersion> = Pick<IInviteVersion, T>;
type PlainMedia = Omit<IInviteVersion["media"], "uploadDate"> & { uploadDate: string };

/** What lists, sitemaps and the language carousel need. */
export type InviteVersionLink = Plain<"serial" | "slug" | "language" | "h1" | "seoDescription"> & {
  path: string;
  media: PlainMedia;
  updatedAt: string;
};
export type InviteVersionData = InviteVersionLink &
  Plain<"title" | "sections" | "slidesHeading" | "slides" | "faqHeading" | "faqs" | "seoTitle" | "keywords">;

function serialize<T extends InviteVersionLink>(doc: unknown): T {
  const v = JSON.parse(JSON.stringify(doc)) as T;
  return { ...v, path: inviteVersionPath(v.language, v.slug) };
}

/** Every published language version, without its page text. */
export const getInviteVersionLinks = cache(async (): Promise<InviteVersionLink[]> => {
  await connectDB();
  const docs = await InviteVersion.find({ published: true })
    .select("-_id serial slug language h1 seoDescription media updatedAt")
    .lean();
  return docs
    .map((d) => serialize<InviteVersionLink>(d))
    .sort((a, b) => a.serial.localeCompare(b.serial) || compareInviteLanguages(a.language, b.language));
});

export async function getInviteVersionsOf(serial: string) {
  return (await getInviteVersionLinks()).filter((v) => v.serial === serial);
}

export const getInviteVersion = cache(async (language: string, slug: string): Promise<InviteVersionData | null> => {
  await connectDB();
  const doc = await InviteVersion.findOne({ language, slug, published: true }).select("-_id -__v").lean();
  return doc ? serialize<InviteVersionData>(doc) : null;
});
