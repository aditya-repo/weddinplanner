import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Put titles, canonicals and robots tags in <head> for every visitor, never streamed in later.
  htmlLimitedBots: /.*/,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.weddinplanner.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      // Legacy/dev: content may still reference CMS origin (e.g. old localhost upload URLs in DB)
      { protocol: "http", hostname: "localhost", pathname: "/**" },
    ],
  },
};

export default nextConfig;
