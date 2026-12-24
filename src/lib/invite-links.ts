/** Categories, religions and URLs of the e-invites section. Safe to import in client components. */
export const INVITES_BASE_PATH = "/e-invites";

export type InviteGroup = {
  slug: string;
  name: string;
  /** H1 on the page. */
  title: string;
  /** Title in Google; falls back to `title` plus the brand. */
  seoTitle?: string;
  description: string;
  intro: string;
};

export const inviteCategories: InviteGroup[] = [
  {
    slug: "wedding-card-designs",
    name: "Wedding Card Designs",
    title: "Wedding Card Video Designs",
    seoTitle: "Wedding Card Video Designs in Hindi & English",
    description:
      "Wedding card video designs in Hindi and English: garden, palace, caricature and photo album styles. Add your names and share on WhatsApp.",
    intro:
      "These designs follow the order of a printed wedding card, one page at a time, but they move. Each one opens with a blessing, introduces the couple and both families, then lists the events and the venue.",
  },
  {
    slug: "invitation-video-templates",
    name: "Invitation Video Templates",
    title: "Wedding Invitation Video Templates",
    seoTitle: "Wedding Invitation Video Templates for WhatsApp",
    description:
      "Animated wedding invitation video templates for WhatsApp: royal palace, baraat, lotus and caricature designs in Hindi and English.",
    intro:
      "Full animated invitations for phones. The scene moves behind the words, so guests see the couple, the programme and the venue in about a minute and a half.",
  },
  {
    slug: "save-the-date-templates",
    name: "Save the Date Templates",
    title: "Save the Date Video Templates",
    seoTitle: "Save the Date Video Templates for Indian Weddings",
    description:
      "Save the date video templates for Indian weddings, in Hindi and English. Lake sunsets, Jaipur balloons and red roses, ready for WhatsApp.",
    intro:
      "Send the date before the full invitation is ready. These videos put the couple's names and the wedding date up front, with room for the events and venue if you already know them.",
  },
  {
    slug: "traditional-invitations",
    name: "Traditional Invitations",
    title: "Traditional Hindi Wedding Invitation Videos",
    seoTitle: "Traditional Hindi Wedding Invitation & Shaadi Card Videos",
    description:
      "Traditional shaadi card videos in Hindi with Ganesh vandana, shlokas, family names and the full programme. Watch each sample in full.",
    intro:
      "Invitations worded the way families have long written them in Hindi: the Ganesh mantra first, then the parents' names, the vaivahik karyakram and the darshanabhilashi list at the close.",
  },
];

export const inviteReligions: InviteGroup[] = [
  {
    slug: "hindu",
    name: "Hindu",
    title: "Hindu Wedding Invitation Videos",
    seoTitle: "Hindu Wedding Invitation Videos in Hindi & English",
    description:
      "Hindu wedding invitation videos with Lord Ganesha, haldi, mehendi, sangeet and the wedding, in Hindi and English. Share on WhatsApp.",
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
/** A template's page in one language, e.g. /ta/e-invites/template/ruby-canopy-wedding-invitation-video */
export const inviteVersionPath = (language: string, slug: string) => `/${language}${INVITES_BASE_PATH}/template/${slug}`;
export const inviteTemplatePath = (slug: string) => `${INVITES_BASE_PATH}/template/${slug}`;

/** What the product is called on the page and in structured data, by main category. */
const productTypes: Record<string, string> = {
  "wedding-card-designs": "Wedding Card Video",
  "save-the-date-templates": "Save the Date Video",
  "invitation-video-templates": "Wedding Invitation Video",
};
export const inviteProductType = (categorySlugs: string[]) =>
  productTypes[categorySlugs[0]] ?? "Wedding Invitation Video";

/** [English name, own name], in the order they are listed. */
const languageNames: Record<string, [string, string]> = {
  en: ["English", "English"],
  hi: ["Hindi", "हिन्दी"],
  bn: ["Bengali", "বাংলা"],
  mr: ["Marathi", "मराठी"],
  te: ["Telugu", "తెలుగు"],
  ta: ["Tamil", "தமிழ்"],
  gu: ["Gujarati", "ગુજરાતી"],
  pa: ["Punjabi", "ਪੰਜਾਬੀ"],
  kn: ["Kannada", "ಕನ್ನಡ"],
  ml: ["Malayalam", "മലയാളം"],
  or: ["Odia", "ଓଡ଼ିଆ"],
  bho: ["Bhojpuri", "भोजपुरी"],
  mai: ["Maithili", "मैथिली"],
};
const languageOrder = Object.keys(languageNames);
export const inviteLanguageName = (code: string) => languageNames[code]?.[0] ?? code;
export const inviteLanguageNative = (code: string) => languageNames[code]?.[1] ?? code;
export const compareInviteLanguages = (a: string, b: string) => languageOrder.indexOf(a) - languageOrder.indexOf(b);

/** 1499, 399 -> 73 */
export const discountPercent = (price: number, salePrice: number) => Math.round((1 - salePrice / price) * 100);

export const formatInr = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

/** 88.6 -> "01:29" */
export function inviteClock(seconds: number): string {
  const total = Math.round(seconds);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}
