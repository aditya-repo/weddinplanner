import { INVITE_OG_SIZE, inviteOgImage } from "@/lib/invite-og";

export const size = INVITE_OG_SIZE;
export const contentType = "image/jpeg";
export const alt = "Free marriage biodata maker in Hindi and English";

export default function Image() {
  return inviteOgImage("Free Marriage Biodata Maker", "Hindi and English. Download as a PDF or image.", []);
}
