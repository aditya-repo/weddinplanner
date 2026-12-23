/** Categories, religions and URLs of the e-invites section. Safe to import in client components. */
export const INVITES_BASE_PATH = "/e-invites";

export type InviteGroup = {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
};

export const inviteCategories: InviteGroup[] = [
  {
    slug: "wedding-card-designs",
    name: "Wedding Card Designs",
    title: "Wedding Card Video Designs",
    description:
      "Wedding card designs that play as a video: painted gardens, palace arches and photo albums with your names, families, events and venue. Watch each sample.",
    intro:
      "These designs follow the order of a printed wedding card, one page at a time, but they move. Each one opens with a blessing, introduces the couple and both families, then lists the events and the venue.",
  },
  {
    slug: "invitation-video-templates",
    name: "Invitation Video Templates",
    title: "Wedding Invitation Video Templates",
    description:
      "Animated wedding invitation video templates in vertical 9:16, from moonlit palaces to lotus ponds. Watch the full sample and see every line you can change.",
    intro:
      "Full animated invitations for phones. The scene moves behind the words, so guests see the couple, the programme and the venue in about a minute and a half.",
  },
  {
    slug: "save-the-date-templates",
    name: "Save the Date Templates",
    title: "Save the Date Video Templates",
    description:
      "Save the date video templates for Indian weddings: sunset lakes, rose arches and hot air balloons. Watch the full samples and choose one for your date.",
    intro:
      "Send the date before the full invitation is ready. These videos put the couple's names and the wedding date up front, with room for the events and venue if you already know them.",
  },
  {
    slug: "traditional-invitations",
    name: "Traditional Invitations",
    title: "Traditional Hindi Wedding Invitation Videos",
    description:
      "Traditional Hindi wedding invitation videos with Ganesh vandana, shlokas, family names and the full vaivahik karyakram. Watch every sample before choosing.",
    intro:
      "Invitations worded the way families have long written them in Hindi: the Ganesh mantra first, then the parents' names, the vaivahik karyakram and the darshanabhilashi list at the close.",
  },
];

export const inviteReligions: InviteGroup[] = [
  {
    slug: "hindu",
    name: "Hindu",
    title: "Hindu Wedding Invitation Videos",
    description:
      "Hindu wedding invitation videos in Hindi and English that open with Lord Ganesha and cover haldi, mehendi, sangeet and the wedding. Watch the full samples.",
    intro:
      "Every design here begins with an invocation to Lord Ganesha and has space for haldi, mehendi, sangeet and the wedding ceremony. Choose Hindi or English wording by the sample you like.",
  },
  {
    slug: "muslim",
    name: "Muslim",
    title: "Muslim Wedding Invitation Videos",
    description: "Muslim wedding invitation videos for nikah and walima. New designs will be listed on this page.",
    intro: "Designs for nikah and walima invitations will be listed on this page.",
  },
  {
    slug: "christian",
    name: "Christian",
    title: "Christian Wedding Invitation Videos",
    description: "Christian wedding invitation videos for church weddings and receptions. New designs will be listed on this page.",
    intro: "Designs for church weddings and receptions will be listed on this page.",
  },
  {
    slug: "sikh",
    name: "Sikh",
    title: "Sikh Wedding Invitation Videos",
    description: "Sikh wedding invitation videos for the Anand Karaj and reception. New designs will be listed on this page.",
    intro: "Designs for Anand Karaj invitations will be listed on this page.",
  },
];

export const getInviteCategory = (slug: string) => inviteCategories.find((c) => c.slug === slug);
export const getInviteReligion = (slug: string) => inviteReligions.find((r) => r.slug === slug);

export const inviteCategoryPath = (slug: string) => `${INVITES_BASE_PATH}/${slug}`;
export const inviteReligionPath = (slug: string) => `${INVITES_BASE_PATH}/religion/${slug}`;
export const inviteTemplatePath = (slug: string) => `${INVITES_BASE_PATH}/template/${slug}`;

/** What the product is called on the page and in structured data, by main category. */
const productTypes: Record<string, string> = {
  "wedding-card-designs": "Wedding Card Video",
  "save-the-date-templates": "Save the Date Video",
  "invitation-video-templates": "Wedding Invitation Video",
};
export const inviteProductType = (categorySlugs: string[]) =>
  productTypes[categorySlugs[0]] ?? "Wedding Invitation Video";

const languageNames: Record<string, string> = { hi: "Hindi", en: "English" };
export const inviteLanguageName = (code: string) => languageNames[code] ?? code;

export const formatInr = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

/** 88.6 -> "01:29" */
export function inviteClock(seconds: number): string {
  const total = Math.round(seconds);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}
