/**
 * Wedding culture menu structure. Labels must match the admin dashboard's
 * WEDDING_CULTURE_CATEGORIES (admin-dashboard/src/lib/weddingCultureCategories.ts):
 * group label = article `category`, item label = article `subCategory`.
 *
 * Items are only linked when a published page exists for them (see
 * resolveWeddingCultureMenu); the rest render as plain text so the menu never
 * links to a 404.
 */

export type WeddingCultureGroup = {
  label: string;
  items: string[];
};

export type WeddingCultureMenuItem = {
  label: string;
  /** Link to the published page, or null when no page is published yet. */
  href: string | null;
};

export type WeddingCultureMenu = Array<{
  label: string;
  items: WeddingCultureMenuItem[];
}>;

export type WeddingCulturePageSummary = {
  title: string;
  slug: string;
  category?: string;
  subCategory?: string;
};

export function slugifyWeddingCultureLabel(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const WEDDING_CULTURE_GROUPS: WeddingCultureGroup[] = [
  {
    label: "North & West India",
    items: [
      "Jammu and Kashmir",
      "Himachal Pradesh",
      "Punjab",
      "Haryana",
      "Delhi",
      "Uttarakhand",
      "Uttar Pradesh",
      "Rajasthan",
      "Gujarat",
      "Maharashtra",
      "Goa",
    ],
  },
  {
    label: "East & North-East India",
    items: [
      "West Bengal",
      "Bihar",
      "Jharkhand",
      "Odisha",
      "Assam",
      "Meghalaya",
      "Nagaland",
      "Manipur",
      "Mizoram",
      "Tripura",
      "Arunachal Pradesh",
      "Sikkim",
    ],
  },
  {
    label: "South India",
    items: ["Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh", "Telangana"],
  },
  {
    label: "Culture by Religion",
    items: ["Hindu", "Muslim", "Christian", "Sikh", "Jain", "Buddhist", "Parsi"],
  },
  {
    label: "Rituals & Ceremonies",
    items: [
      "Roka",
      "Tilak",
      "Haldi",
      "Mehendi",
      "Sangeet",
      "Cocktail",
      "Baraat",
      "Jaimala",
      "Kanyadaan",
      "Saat Phere",
      "Vidaai",
      "Griha Pravesh",
      "Pag Phera",
      "Mooh Dikhai",
      "Reception",
    ],
  },
];

const norm = (s?: string) => (s ?? "").trim().toLowerCase();

/**
 * Finds the published page for a menu item: first by category + subCategory,
 * then by subCategory alone, then by a slug equal to the slugified label.
 */
export function findWeddingCulturePage(
  pages: WeddingCulturePageSummary[],
  groupLabel: string,
  itemLabel: string
): WeddingCulturePageSummary | undefined {
  const item = norm(itemLabel);
  const group = norm(groupLabel);
  return (
    pages.find((p) => norm(p.subCategory) === item && norm(p.category) === group) ??
    pages.find((p) => norm(p.subCategory) === item) ??
    pages.find((p) => p.slug === slugifyWeddingCultureLabel(itemLabel))
  );
}

export function resolveWeddingCultureMenu(
  pages: WeddingCulturePageSummary[]
): WeddingCultureMenu {
  return WEDDING_CULTURE_GROUPS.map((group) => ({
    label: group.label,
    items: group.items.map((label) => {
      const page = findWeddingCulturePage(pages, group.label, label);
      return { label, href: page ? `/wedding-culture/${page.slug}` : null };
    }),
  }));
}
