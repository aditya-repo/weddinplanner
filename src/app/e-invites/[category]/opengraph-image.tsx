import { getInviteCategory } from "@/lib/invite-links";
import { getInviteTemplatesByCategory } from "@/lib/invites";
import { INVITE_OG_SIZE, inviteOgImage } from "@/lib/invite-og";

export const revalidate = 86400;
export const size = INVITE_OG_SIZE;
export const contentType = "image/jpeg";
export const alt = "Wedding invitation video designs";

export default async function Image({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const templates = await getInviteTemplatesByCategory(category);
  return inviteOgImage(getInviteCategory(category)?.title ?? "Wedding Invitation Videos", "Watch every sample in full, then share yours on WhatsApp", templates.slice(0, 3).map((t) => t.media.thumbnailUrl));
}
