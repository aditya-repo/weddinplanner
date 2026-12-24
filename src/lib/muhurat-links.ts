import { liveHref } from "@/lib/site-routes";

export const muhuratMonths2026 = [
  { name: "January 2026 Wedding Dates", slug: "january" },
  { name: "February 2026 Wedding Dates", slug: "february" },
  { name: "March 2026 Wedding Dates", slug: "march" },
  { name: "April 2026 Wedding Dates", slug: "april" },
  { name: "May 2026 Wedding Dates", slug: "may" },
  { name: "June 2026 Wedding Dates", slug: "june" },
  { name: "July 2026 Wedding Dates", slug: "july" },
  { name: "August 2026 Wedding Dates", slug: "august" },
  { name: "September 2026 Wedding Dates", slug: "september" },
  { name: "October 2026 Wedding Dates", slug: "october" },
  { name: "November 2026 Wedding Dates", slug: "november" },
  { name: "December 2026 Wedding Dates", slug: "december" },
] as const;

export const muhuratMonths2027 = muhuratMonths2026.map((month) => ({
  name: month.name.replace("2026", "2027"),
  slug: month.slug,
}));

export const muhuratRegions = [
  { name: "North Indian Panchang", slug: "north-indian-panchang" },
  { name: "Bihar / Mithila Panchang", slug: "bihar-mithila-panchang" },
  { name: "Bengali Wedding Calendar", slug: "bengali" },
  { name: "South Indian Muhurat Traditions", slug: "south-indian" },
  { name: "Gujarati Wedding Dates", slug: "gujarati" },
  { name: "Marwari Wedding Dates", slug: "marwari" },
] as const;

export const MUHURAT_BASE_PATH = "/muhurat";
export const KUNDLI_MATCHING_PATH = "/kundli-matching";
export const WEDDING_DATE_FINDER_PATH = "/wedding-date-finder";
export const BIODATA_MAKER_PATH = "/marriage-biodata-maker";
export const MANGAL_DOSHA_PATH = "/mangal-dosha-calculator";
export const RASHI_CALCULATOR_PATH = "/rashi-calculator";
export const NAKSHATRA_CALCULATOR_PATH = "/nakshatra-calculator";

/** Every free tool, in menu order. */
export const freeTools = [
  { name: "Kundli Matching", path: KUNDLI_MATCHING_PATH },
  { name: "Wedding Date Finder", path: WEDDING_DATE_FINDER_PATH },
  { name: "Marriage Biodata Maker", path: BIODATA_MAKER_PATH },
  { name: "Mangal Dosha Calculator", path: MANGAL_DOSHA_PATH },
  { name: "Rashi Calculator", path: RASHI_CALCULATOR_PATH },
  { name: "Nakshatra Calculator", path: NAKSHATRA_CALCULATOR_PATH },
];

/** e.g. /muhurat/2026/january */
export function muhuratMonthPath(year: string | number, monthSlug: string) {
  return `${MUHURAT_BASE_PATH}/${year}/${monthSlug}`;
}

/** Link to a month page, or its coming-soon page if it is not built yet. */
export function muhuratMonthHref(year: string | number, monthSlug: string) {
  return liveHref(muhuratMonthPath(year, monthSlug));
}

/** Link to a region/tradition page, or its coming-soon page if not built yet. */
export function muhuratRegionHref(regionSlug: string) {
  return liveHref(`${MUHURAT_BASE_PATH}/${regionSlug}`);
}
