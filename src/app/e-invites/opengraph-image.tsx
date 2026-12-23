import { getInviteTemplates } from "@/lib/invites";
import { INVITE_OG_SIZE, inviteOgImage } from "@/lib/invite-og";

export const revalidate = 86400;
export const size = INVITE_OG_SIZE;
export const contentType = "image/jpeg";
export const alt = "Digital wedding invitation video designs";

export default async function Image() {
  const templates = await getInviteTemplates();
  return inviteOgImage("Digital Wedding Invitation Videos", "Hindi and English designs to share on WhatsApp", templates.slice(1, 4).map((t) => t.media.thumbnailUrl));
}
