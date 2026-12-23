import type { MetadataRoute } from "next";
import { getStaticSiteUrl } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/coming-soon/", "/api/"],
    },
    sitemap: [`${getStaticSiteUrl()}/sitemap.xml`, `${getStaticSiteUrl()}/video-sitemap.xml`],
  };
}
