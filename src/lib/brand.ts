export const SITE_NAME = "Weddin Planner";

/** Writes the brand one way in CMS titles, including ones cut off as "WeddinPlann". Leaves "weddinplanner.com" alone. */
export const brandText = (text: string) => text.replace(/Weddin\s?Plann(?:er)?\b(?!\.com)/gi, SITE_NAME);
