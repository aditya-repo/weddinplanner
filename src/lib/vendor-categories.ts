/**
 * The vendor marketplace categories: URLs, SEO text and pre-launch content.
 * Safe to import in client components. Whether a category is live is never
 * written here: it depends on the verified vendors in the database (lib/vendors.ts).
 */
export type VendorLink = { title: string; href: string; description: string };

export type VendorCategory = {
  slug: string;
  path: string;
  /** Name on cards, breadcrumbs and links. */
  name: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  color: string;
  /** VendorCategory slugs in the admin database that belong to this page. */
  dbSlugs: string[];
  empty: { heading: string; body: string; checklistTitle: string; checklist: string[] };
  links: VendorLink[];
};

export const VENDORS_PATH = "/vendors";

const tools = {
  dateFinder: {
    title: "Wedding Date Finder",
    href: "/wedding-date-finder",
    description: "Rank the 2027 wedding dates by both birth details.",
  },
  muhurat: {
    title: "Wedding Muhurat Calendar",
    href: "/muhurat",
    description: "Shubh vivah muhurat dates, month by month.",
  },
  invites: {
    title: "E-Invites",
    href: "/e-invites",
    description: "Video invitations to share on WhatsApp.",
  },
  shopping: {
    title: "Shopping Guide",
    href: "/shopping-guide",
    description: "A shopping checklist for the bride, groom, decor and gifts.",
  },
  culture: {
    title: "Wedding Culture",
    href: "/wedding-culture",
    description: "Rituals and traditions from across India.",
  },
} satisfies Record<string, VendorLink>;

export const vendorCategories: VendorCategory[] = [
  {
    slug: "venues",
    path: "/venues",
    name: "Banquet & Halls",
    h1: "Wedding Venues and Banquet Halls",
    seoTitle: "Wedding Venues & Banquet Halls | Weddin Planner",
    seoDescription:
      "Wedding venues and banquet halls on Weddin Planner. See what to check before you book a venue, and find a wedding date first.",
    image: "https://cdn.weddinplanner.com/blogs/1798098834167-home-vendor-hall.webp",
    color: "#f6b896",
    dbSlugs: ["venues", "venue", "wedding-venues", "banquet-halls"],
    empty: {
      heading: "Wedding venues are coming soon",
      body: "We have not listed any venues yet. Each one will be checked by our team before it appears here.",
      checklistTitle: "What to ask a venue before you book",
      checklist: [
        "Is the hall free on your muhurat date, and until what time can the ceremony run?",
        "How many guests can sit for dinner, not only stand in the hall?",
        "Can you bring your own caterer and decorator?",
        "What do taxes, power backup, parking and rooms add to the quote?",
      ],
    },
    links: [tools.muhurat, tools.dateFinder, tools.invites, tools.shopping],
  },
  {
    slug: "photographers",
    path: "/vendor/photographers",
    name: "Photographers",
    h1: "Wedding Photographers",
    seoTitle: "Wedding Photographers | Weddin Planner",
    seoDescription:
      "Wedding photographers on Weddin Planner. Read what to ask about albums, delivery time and coverage before you book one.",
    image: "https://cdn.weddinplanner.com/blogs/1798098834167-home-vendor-photography.webp",
    color: "#d4bbd0",
    dbSlugs: ["photographers", "photographer", "photography", "wedding-photographers"],
    empty: {
      heading: "Wedding photographers are coming soon",
      body: "We have not listed any photographers yet. Each one will be checked by our team before they appear here.",
      checklistTitle: "What to ask a photographer before you book",
      checklist: [
        "Can you see one full wedding they shot, not only the best frames?",
        "Who will be there on the day, and how many people are in the team?",
        "How many edited photos do you get, and when?",
        "Are travel, albums and the wedding film part of the price?",
      ],
    },
    links: [tools.invites, tools.muhurat, tools.culture, tools.shopping],
  },
  {
    slug: "planning-decors",
    path: "/vendor/planning-decors",
    name: "Planning & Decors",
    h1: "Wedding Planners and Decorators",
    seoTitle: "Wedding Planners & Decorators | Weddin Planner",
    seoDescription:
      "Wedding planners and decorators on Weddin Planner. See what to settle on mandap, flowers, lighting and setup time before you book.",
    image: "https://cdn.weddinplanner.com/blogs/1798098834167-home-vendor-decor.webp",
    color: "#f2d8d4",
    dbSlugs: ["planning-decors", "planning-decor", "wedding-planners", "decorators"],
    empty: {
      heading: "Wedding planners and decorators are coming soon",
      body: "We have not listed any planners or decorators yet. Each one will be checked by our team before they appear here.",
      checklistTitle: "What to settle with a decorator",
      checklist: [
        "Which parts are fresh flowers, and what happens if a flower is out of season?",
        "Does the quote cover the mandap, stage, entrance and lighting?",
        "When can the team start setting up at your venue?",
        "Who will be on site during the functions?",
      ],
    },
    links: [tools.shopping, tools.culture, tools.muhurat, tools.invites],
  },
  {
    slug: "bridal-makeup",
    path: "/vendor/bridal-makeup",
    name: "Makeup & Bridal",
    h1: "Bridal Makeup Artists",
    seoTitle: "Bridal Makeup Artists | Weddin Planner",
    seoDescription:
      "Bridal makeup artists on Weddin Planner. Find out what to ask about trials, products, timing and family makeup before you book.",
    image: "https://cdn.weddinplanner.com/blogs/1798098834167-home-vendor-beauty.webp",
    color: "#e5d3bd",
    dbSlugs: ["bridal-makeup", "makeup", "makeup-artists", "bridal-makeup-artists"],
    empty: {
      heading: "Bridal makeup artists are coming soon",
      body: "We have not listed any makeup artists yet. Each one will be checked by our team before they appear here.",
      checklistTitle: "What to ask a makeup artist before you book",
      checklist: [
        "Is a trial included, and can you do it in daylight?",
        "Which products will they use on your skin type?",
        "Do hair, draping and lashes cost extra?",
        "How early must they start to be ready for your muhurat?",
      ],
    },
    links: [tools.shopping, tools.muhurat, tools.invites, tools.culture],
  },
  {
    slug: "food-catering",
    path: "/vendor/food-catering",
    name: "Food & Catering",
    h1: "Wedding Caterers",
    seoTitle: "Wedding Caterers & Food Services | Weddin Planner",
    seoDescription:
      "Wedding caterers on Weddin Planner. Learn what to check on menus, plate counts, staff and tasting sessions before you book.",
    image: "https://cdn.weddinplanner.com/blogs/1798098834167-home-vendor-catering.webp",
    color: "#d8dffc",
    dbSlugs: ["food-catering", "catering", "caterers", "food-and-catering"],
    empty: {
      heading: "Wedding caterers are coming soon",
      body: "We have not listed any caterers yet. Each one will be checked by our team before they appear here.",
      checklistTitle: "What to ask a caterer before you book",
      checklist: [
        "Can you taste the menu before you pay an advance?",
        "What is the minimum plate count, and how are extra plates charged?",
        "Can they cook Jain, no onion-garlic or regional dishes?",
        "Are serving staff, crockery and drinking water included?",
      ],
    },
    links: [tools.culture, tools.muhurat, tools.invites, tools.shopping],
  },
  {
    slug: "mehandi",
    path: "/vendor/mehandi",
    name: "Bridal Mehandi",
    h1: "Bridal Mehandi Artists",
    seoTitle: "Bridal Mehandi Artists | Weddin Planner",
    seoDescription:
      "Bridal mehandi artists on Weddin Planner. See what to ask about design, timing, guests and natural henna before you book.",
    image: "https://cdn.weddinplanner.com/blogs/1798098834167-home-bride-mehndi.webp",
    color: "#dfb2ad",
    dbSlugs: ["mehandi", "mehendi", "mehndi", "mehendi-artists", "bridal-mehandi"],
    empty: {
      heading: "Bridal mehandi artists are coming soon",
      body: "We have not listed any mehandi artists yet. Each one will be checked by our team before they appear here.",
      checklistTitle: "What to ask a mehandi artist before you book",
      checklist: [
        "Is the henna natural, with no added chemicals?",
        "How long will the bridal design take?",
        "How many artists will come for your guests?",
        "Do they charge per hand, per hour or per function?",
      ],
    },
    links: [tools.culture, tools.shopping, tools.invites, tools.muhurat],
  },
];

/** The marketplace front page. Not a database category. */
export const vendorHub = {
  h1: "Wedding Vendors",
  seoTitle: "Wedding Vendors by Category | Weddin Planner",
  seoDescription:
    "Wedding vendors on Weddin Planner by category: venues, photographers, decorators, makeup artists, caterers and mehandi artists.",
  empty: {
    heading: "Our vendor listings are coming soon",
    body: "We have not listed any vendors yet. Each business will be checked by our team before it appears here.",
    checklistTitle: "What you can do before you book vendors",
    checklist: [
      "Fix the wedding date, because every vendor will ask for it first.",
      "Agree on a guest count and a total budget with both families.",
      "List the functions you will hold and the rituals that matter to you.",
      "Send a save the date, so guests can plan their travel.",
    ],
  },
  links: [tools.dateFinder, tools.muhurat, tools.invites, tools.shopping],
};

export const getVendorCategory = (slug: string) => vendorCategories.find((c) => c.slug === slug);

/** Venue profiles live under /venue/<id>, all others under /vendor/<category>/<id>. */
export const vendorProfilePath = (categorySlug: string, id: string) =>
  categorySlug === "venues" ? `/venue/${id}` : `/vendor/${categorySlug}/${id}`;
