import { notFound } from "next/navigation";
import { inviteLanguageName, inviteProductType } from "@/lib/invite-links";
import { INVITE_OG_SIZE, inviteOgImage } from "@/lib/invite-og";
import { getInviteTemplateBySerial } from "@/lib/invites";
import { getInviteVersion } from "@/lib/invite-versions";

export const revalidate = 86400;
export const size = INVITE_OG_SIZE;
export const contentType = "image/jpeg";
export const alt = "Wedding invitation video design";

/** The title stays in English: the image generator has no fonts for the Indian scripts. */
export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const v = await getInviteVersion(lang, slug);
  const t = v && (await getInviteTemplateBySerial(v.serial));
  if (!v || !t) notFound();
  return inviteOgImage(t.title, `${inviteProductType(t.categorySlugs)} in ${inviteLanguageName(v.language)}`, [v.media.thumbnailUrl]);
}
