import { notFound } from "next/navigation";
import { inviteLanguageName, inviteProductType } from "@/lib/invite-links";
import { getInviteTemplateBySlug } from "@/lib/invites";
import { INVITE_OG_SIZE, inviteOgImage } from "@/lib/invite-og";

export const revalidate = 86400;
export const size = INVITE_OG_SIZE;
export const contentType = "image/jpeg";
export const alt = "Wedding invitation video design";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const t = await getInviteTemplateBySlug((await params).slug);
  if (!t) notFound();
  return inviteOgImage(t.title, `${inviteProductType(t.categorySlugs)} in ${inviteLanguageName(t.language)}`, [t.media.thumbnailUrl]);
}
