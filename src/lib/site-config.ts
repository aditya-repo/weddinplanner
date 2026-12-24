import { headers } from "next/headers";

/**
 * Global site URL for canonical links, megamenu, etc.
 * Uses the current request host when available (so megamenu links match the site you're on).
 * Fallback: NEXT_PUBLIC_SITE_URL in .env (e.g. https://yoursite.com or http://localhost:4000 for main-site dev).
 */
export async function getSiteUrl(): Promise<string> {
  try {
    const h = await headers();
    const host = h.get("host");
    const proto = h.get("x-forwarded-proto") ?? "http";
    if (host) return `${proto}://${host}`.replace(/\/$/, "");
  } catch {
    // no request context (e.g. build-time)
  }
  return process.env.NEXT_PUBLIC_SITE_URL ?? "";
}

/**
 * Static-safe site URL for SSG/ISR routes.
 * Always derives from NEXT_PUBLIC_SITE_URL and never uses headers(),
 * so it can be called at build time without marking the route dynamic.
 */
export function getStaticSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://weddinplanner.com").replace(/\/$/, "");
}
