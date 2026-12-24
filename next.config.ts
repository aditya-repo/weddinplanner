import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Put titles, canonicals and robots tags in <head> for every visitor, never streamed in later.
  htmlLimitedBots: /.*/,
  images: {
    // 480 added: cards are shown at 160-300px, and 640 was the next size up.
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 480],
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
