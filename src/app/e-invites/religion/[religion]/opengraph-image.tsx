import { getInviteReligion } from "@/lib/invite-links";
import { getInviteTemplatesByReligion } from "@/lib/invites";
import { INVITE_OG_SIZE, inviteOgImage } from "@/lib/invite-og";

export const revalidate = 86400;
export const size = INVITE_OG_SIZE;
export const contentType = "image/jpeg";
export const alt = "Wedding invitation video designs";

export default async function Image({ params }: { params: Promise<{ religion: string }> }) {
  const { religion } = await params;
  const templates = await getInviteTemplatesByReligion(religion);
  return inviteOgImage(getInviteReligion(religion)?.title ?? "Wedding Invitation Videos", "Watch every sample in full, then share yours on WhatsApp", templates.slice(0, 3).map((t) => t.media.thumbnailUrl));
}
