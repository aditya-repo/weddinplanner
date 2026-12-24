/**
 * Menu links point either to a page that exists in this app or, when the page
 * has not been built yet, to the matching /coming-soon/... page, so no menu
 * link ends in a 404. Add a path to LIVE_PATHS once its page is built.
 */
export const LIVE_PATHS = new Set<string>([
  "/",
  "/blog",
  "/wedding-culture",
  "/muhurat",
  "/muhurat/2026",
  "/muhurat/2026/november",
  "/muhurat/2026/december",
  "/muhurat/2027",
  "/muhurat/2028",
  "/shopping-guide",
  "/e-invites",
  "/kundli-matching",
  "/wedding-date-finder",
  "/marriage-biodata-maker",
  "/mangal-dosha-calculator",
  "/rashi-calculator",
  "/nakshatra-calculator",
]);

/** Path prefixes whose every sub-path is served by a dynamic route. */
const LIVE_PREFIXES = ["/blog/", "/muhurat/2027/", "/wedding-culture/", "/shopping-guide/", "/e-invites/"];

export function isLivePath(path: string): boolean {
  return LIVE_PATHS.has(path) || LIVE_PREFIXES.some((p) => path.startsWith(p));
}

/** "/wedding-trends/state/bihar" -> "/coming-soon/wedding-trends-state-bihar" */
export function comingSoonPath(path: string): string {
  const slug = path.replace(/^\/+|\/+$/g, "").replace(/\//g, "-");
  return `/coming-soon/${slug}`;
}

/** The path itself if its page exists, otherwise its coming-soon page. */
export function liveHref(path: string): string {
  return isLivePath(path) ? path : comingSoonPath(path);
}
