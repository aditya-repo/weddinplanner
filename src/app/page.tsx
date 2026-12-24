import type { Metadata } from "next";
import { MUHURAT_BASE_PATH } from "@/lib/muhurat-links";
import { INVITES_BASE_PATH } from "@/lib/invite-links";
import { INVITE_SITE_URL, jsonLd } from "@/lib/invite-seo-utils";
import { getInviteTemplates, toInviteCard, type InviteCard as InviteCardData } from "@/lib/invites";
import InviteCard from "@/ui/invites/invite-card";
import InviteCarousel from "@/ui/invites/invite-carousel";
import FreeTools from "@/ui/main-page/free-tools";
import HeroBanner from "@/ui/main-page/hero-banner";
import LatestBlog from "@/ui/main-page/latest-blog";
import UpcomingMuhuratCard, { getUpcomingMuhurats } from "@/ui/main-page/upcoming-muhurat";
import BrideCard from "@/ui/reusable/bride-card";
import Carousel from "@/ui/reusable/carousel";
import GroomCard from "@/ui/reusable/groom-card";
import VendorCatalog from "@/ui/reusable/vendor-catalog";
import SearchBarDesktop from "@/ui/search/desktop";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

// ISR: rebuilt at most every 5 minutes, so the page can be cached.
export const revalidate = 300;

const TITLE = "Indian Wedding Planning Tools & Video Invites | Weddin Planner";
const DESCRIPTION =
  "Indian wedding planning tools in one place: find a wedding date, explore traditions from across India and choose a video invitation to share on WhatsApp.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: INVITE_SITE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: INVITE_SITE_URL,
    siteName: "Weddin Planner",
    type: "website",
    images: [{ url: "https://cdn.weddinplanner.com/blogs/1798040970603-home-banner-palace.webp", alt: "Flower-decorated wedding mandap on a lakeside palace terrace at sunset" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const organizationId = `${INVITE_SITE_URL}/#organization`;

/** Address and email as shown on the contact page. */
const siteData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Weddin Planner",
      alternateName: "weddinplanner.com",
      url: `${INVITE_SITE_URL}/`,
      publisher: { "@id": organizationId },
    },
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "Weddin Planner",
      url: `${INVITE_SITE_URL}/`,
      logo: `${INVITE_SITE_URL}/logo.png`,
      email: "support@weddinplanner.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "RKS Building, Beur More, Anishabad",
        addressLocality: "Patna",
        addressRegion: "Bihar",
        postalCode: "800002",
        addressCountry: "IN",
      },
    },
  ],
};

/** One design from each category in turn, so the first cards show the full range. */
async function getHomeInvites(limit = 12): Promise<InviteCardData[]> {
  try {
    const groups = new Map<string, InviteCardData[]>();
    for (const t of await getInviteTemplates()) {
      const key = t.categorySlugs[0];
      groups.set(key, [...(groups.get(key) ?? []), toInviteCard(t)]);
    }
    const lists = [...groups.values()];
    const longest = Math.max(0, ...lists.map((l) => l.length));
    return Array.from({ length: longest }, (_, i) => lists.flatMap((l) => l[i] ?? [])).flat().slice(0, limit);
  } catch (error) {
    console.error("[getHomeInvites] could not load e-invites", error);
    return [];
  }
}

import { getHomeCultureArticles } from "@/lib/wedding-culture";
import { getLiveVendorSlugsSafe } from "@/lib/vendors";

function isLikelyMongoConnectError(err: unknown): boolean {
  const msg = String((err as { message?: unknown } | null)?.message ?? err);
  if (msg.includes("querySrv") && (msg.includes("ECONNREFUSED") || msg.includes("ENOTFOUND"))) {
    return true;
  }
  if (!err || typeof err !== "object") return false;
  const e = err as Record<string, unknown>;
  return (
    e.name === "MongoServerSelectionError" ||
    (e.code === "ECONNREFUSED" && e.syscall === "querySrv") ||
    (e.code === "ENOTFOUND" && e.syscall === "querySrv") ||
    (e.code === "ETIMEOUT" && (e.syscall === "querySrv" || e.syscall === "connect"))
  );
}

async function getCultureArticles() {
  try {
    return await getHomeCultureArticles();
  } catch (error) {
    if (!isLikelyMongoConnectError(error)) {
      console.error("[getCultureArticles] Error fetching wedding culture articles:", error);
    }
    return [];
  }
}

export default async function Home() {
  // First-paint slide counts (desktop); each Carousel switches to its mobile count in the browser.
  const blogcount = 3.2;
  const [cultureArticles, invites, liveVendorSlugs] = await Promise.all([
    getCultureArticles(),
    getHomeInvites(),
    getLiveVendorSlugsSafe(),
  ]);
  const muhurats = getUpcomingMuhurats();
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(siteData) }} />
      <div className="relative">
        <div className="w-full md:h-[500px] h-[360px] relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.08)]">
          <HeroBanner />
        </div>
        <div className="absolute inset-0 flex items-center justify-center w-full pt-12 pb-4">
          <SearchBarDesktop />
        </div>
      </div>
      <div className="md:mx-auto ml-0  mt-5 max-w-[1300px]">
        {invites.length > 0 && (
          <section className="mt-5 px-4 mb-8">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg text-main-dark font-semibold">Digital Invitation Videos</h2>
              <Link className="text-main-dark" href={INVITES_BASE_PATH}>
                View all <span className="sr-only">invitation videos </span>
                <FontAwesomeIcon icon={faAngleRight} className="h-4" />
              </Link>
            </div>
            <InviteCarousel label="Digital Invitation Videos">
              {invites.map((card) => (
                <InviteCard key={card.slug} card={card} sizes="(min-width: 1024px) 300px, (min-width: 640px) 36vw, 62vw" />
              ))}
            </InviteCarousel>
          </section>
        )}

        <FreeTools />

        <div className="px-4 my-5">
          <div className="flex justify-between items-center mb-3">
            <h4 className="text-lg text-main-dark font-semibold">
              Vendor Categories
            </h4>
            <Link className="text-main-dark" href={"/vendors"}>
              View all Categories{" "}
              <FontAwesomeIcon icon={faAngleRight} className="h-4" />
            </Link>
          </div>
          <VendorCatalog liveSlugs={liveVendorSlugs} />
        </div>

        {muhurats.length > 0 && (
          <section className="px-4 mb-8">
            <div className="flex justify-between items-center mb-1">
              <h2 className="text-lg text-main-dark font-semibold">Upcoming Wedding Muhurats</h2>
              <Link className="text-main-dark" href={MUHURAT_BASE_PATH}>
                View all <span className="sr-only">wedding muhurats </span>
                <FontAwesomeIcon icon={faAngleRight} className="h-4" />
              </Link>
            </div>
            <Carousel desktop={3.5} mobile={1.2} initialSize={3.5}>
              {muhurats.map((month) => (
                <UpcomingMuhuratCard key={month.slug} month={month} />
              ))}
            </Carousel>
          </section>
        )}

        <div className="px-4 mb-8">
          <div className="flex justify-between items-center mb-3">
            <h4 className="text-lg text-main-dark font-semibold">
              Wedding Planning for Bride
            </h4>
          </div>
          <BrideCard liveSlugs={liveVendorSlugs} />
        </div>

        <div className="px-4 mb-8">
          <div className="flex justify-between items-center mb-3">
            <h4 className="text-lg text-main-dark font-semibold">
              Wedding Planning for Groom
            </h4>
          </div>
          <GroomCard />
        </div>

        {cultureArticles.length > 0 && (
          <section className="mt-5 mb-20 px-4">
            <div className="flex justify-between items-center mb-1">
              <h2 className="text-lg text-main-dark font-semibold">Top 5 Wedding Cultures</h2>
              <Link className="text-main-dark" href="/wedding-culture">
                View all <span className="sr-only">wedding cultures </span>
                <FontAwesomeIcon icon={faAngleRight} className="h-4" />
              </Link>
            </div>
            <Carousel desktop={3} mobile={1.2} initialSize={blogcount}>
              {cultureArticles.map((article) => (
                <LatestBlog key={article.id} articles={[article]} basePath="/wedding-culture" />
              ))}
            </Carousel>
          </section>
        )}
      </div>
    </div>
  );
}
