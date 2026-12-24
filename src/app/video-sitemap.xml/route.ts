import { inviteProductType, inviteTemplatePath } from "@/lib/invite-links";
import { getInviteTemplates, isInviteNoindex } from "@/lib/invites";
import { getInviteVersionLinks } from "@/lib/invite-versions";
import { inviteUrl, toIstIso } from "@/lib/invite-seo-utils";

export const revalidate = 3600;

const xml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Video sitemap of the published e-invite samples (watermarked previews). */
export async function GET() {
  const templates = (await getInviteTemplates()).filter((t) => !isInviteNoindex(t));
  const versions = (await getInviteVersionLinks()).filter((v) => templates.some((t) => t.serial === v.serial));
  const videos = [
    // A design with an English version is listed by its versions below.
    ...templates.filter((t) => t.path === inviteTemplatePath(t.slug)).map((t) => ({
      path: t.path,
      title: `${t.title} - ${inviteProductType(t.categorySlugs)} sample`,
      description: t.shortDescription,
      media: t.media,
    })),
    ...versions.map((v) => ({ path: v.path, title: v.h1, description: v.seoDescription, media: v.media })),
  ];
  const urls = videos.map(
    ({ path, title, description, media }) => `  <url>
    <loc>${xml(inviteUrl(path))}</loc>
    <video:video>
      <video:thumbnail_loc>${xml(media.thumbnailUrl)}</video:thumbnail_loc>
      <video:title>${xml(title)}</video:title>
      <video:description>${xml(description)}</video:description>
      <video:content_loc>${xml(media.previewVideoUrl)}</video:content_loc>
      <video:duration>${Math.round(media.durationSeconds)}</video:duration>
      <video:publication_date>${toIstIso(media.uploadDate)}</video:publication_date>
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
