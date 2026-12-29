/** Articles with fewer sections than this are short enough to read without a contents box. */
const MIN_SECTIONS = 3;

type Section = { id: string; label: string };

const plainText = (html: string) => html.replace(/<[^>]*>/g, " ").replace(/&nbsp;|\s+/g, " ").trim();

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/&[#\w]+;/g, " ")
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");

function contentsBox(sections: Section[]) {
  const items = sections.map(({ id, label }) => `<li><a href="#${id}">${label}</a></li>`).join("");
  return `<nav class="article-toc" aria-label="In this guide"><details open><summary>In this guide</summary><ol>${items}</ol></details></nav>`;
}

/**
 * Prepares saved article HTML for the page: gives every H2 an anchor, puts an
 * "In this guide" box before the first one, and lets keyboard users scroll wide tables.
 * `faqId` is the id of the page's own FAQ section, when it has one.
 */
export function prepareArticleHtml(html: string, faqId?: string): string {
  const sections: Section[] = [];
  // Ids already on the page or in the article must not be used twice.
  const used = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
  if (faqId) used.add(faqId);

  let firstHeading = -1;
  let result = html.replace(
    /<h2\b([^>]*)>([\s\S]*?)<\/h2>/g,
    (heading, attributes: string, content: string, offset: number) => {
      const label = plainText(content).replace(/^[\p{Extended_Pictographic}\u{FE0F}\u{200D}\s]+/u, "");
      if (!label) return heading;
      if (firstHeading < 0) firstHeading = offset;

      const existing = attributes.match(/\sid="([^"]+)"/)?.[1];
      if (existing) {
        sections.push({ id: existing, label });
        return heading;
      }

      const base = slugify(label) || "section";
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      sections.push({ id, label });
      return `<h2 id="${id}"${attributes}>${content}</h2>`;
    }
  );

  if (sections.length >= MIN_SECTIONS) {
    if (faqId) sections.push({ id: faqId, label: "Frequently asked questions" });
    // Nothing before the first heading has changed, so its position still holds.
    result = result.slice(0, firstHeading) + contentsBox(sections) + result.slice(firstHeading);
  }

  return result.replace(
    /<div class="tableWrapper">/g,
    '<div class="tableWrapper" role="region" aria-label="Table" tabindex="0">'
  );
}
