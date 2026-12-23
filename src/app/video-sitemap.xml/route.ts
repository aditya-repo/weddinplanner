import { inviteProductType, inviteTemplatePath } from "@/lib/invite-links";
import { getInviteTemplates, isInviteNoindex } from "@/lib/invites";
import { inviteUrl, toIstIso } from "@/lib/invite-seo-utils";

export const revalidate = 3600;

const xml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Video sitemap of the published e-invite samples (watermarked previews). */
export async function GET() {
  const templates = (await getInviteTemplates()).filter((t) => !isInviteNoindex(t));
  const urls = templates.map(
    (t) => `  <url>
    <loc>${xml(inviteUrl(inviteTemplatePath(t.slug)))}</loc>
    <video:video>
      <video:thumbnail_loc>${xml(t.media.thumbnailUrl)}</video:thumbnail_loc>
      <video:title>${xml(`${t.title} - ${inviteProductType(t.categorySlugs)} sample`)}</video:title>
      <video:description>${xml(t.shortDescription)}</video:description>
      <video:content_loc>${xml(t.media.previewVideoUrl)}</video:content_loc>
      <video:duration>${Math.round(t.media.durationSeconds)}</video:duration>
      <video:publication_date>${toIstIso(t.media.uploadDate)}</video:publication_date>
    </video:video>
  </url>`
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls.join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
