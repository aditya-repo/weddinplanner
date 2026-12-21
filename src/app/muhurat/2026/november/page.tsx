import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { getArticles } from "@/lib/articles";
import { getStaticSiteUrl } from "@/lib/site-config";
import { MUHURAT_BASE_PATH, muhuratMonthPath } from "@/lib/muhurat-links";
import {
  buildArticleJsonLd,
  MUHURAT_PUBLISH_DATES,
  type MuhuratArticleMeta,
} from "@/lib/muhurat-article-meta";
import Carousel from "@/ui/reusable/carousel";
import LatestBlog from "@/ui/main-page/latest-blog";
import ArticleMetaBar from "@/ui/muhurat/article-meta-bar";
import ArticleShare from "@/ui/muhurat/article-share";
import MuhuratBreadcrumb, {
  monthBreadcrumbs,
} from "@/ui/muhurat/muhurat-breadcrumb";
import { MuhuratArticleShell } from "@/ui/muhurat/muhurat-article-sidebar";

const PAGE_TITLE = "November 2026 Wedding Dates: Vivah Muhurat Calendar";
const META_TITLE =
  "November 2026 Wedding Dates | Shubh Vivah Muhurat Calendar";
const PAGE_DESCRIPTION =
  "Auspicious wedding dates in November 2026 as per the Hindu Panchang — dates, Nakshatra, Tithi, and why wedding season reopens this month.";

const KEYWORDS = [
  "november 2026 wedding dates",
  "november 2026 vivah muhurat",
  "shubh vivah muhurat november 2026",
  "auspicious marriage dates november 2026",
  "hindu wedding dates november 2026",
  "panchang wedding dates november",
  "dev uthani ekadashi wedding",
];

const PAGE_PATH = muhuratMonthPath(2026, "november");
const YEAR_PATH = `${MUHURAT_BASE_PATH}/2026`;

const COVER_IMAGE = "/muhurat/muhurat-nov-main.webp";
const COVER_IMAGE_ALT =
  "November 2026 Vivah Muhurat calendar showing auspicious Hindu wedding dates";
const SUPPORTING_IMAGE = "/muhurat/muhurat-nov-other.webp";
const SUPPORTING_IMAGE_ALT =
  "November 2026 auspicious wedding dates with Nakshatra and Tithi details";

const ARTICLE_META: MuhuratArticleMeta = {
  author: "Sweta Suman",
  publishedAt: MUHURAT_PUBLISH_DATES.november2026,
  modifiedAt: MUHURAT_PUBLISH_DATES.november2026,
  readingTimeMinutes: 5,
};

const weddingDates = [
  {
    date: "November 20, 2026",
    day: "Friday",
    nakshatra: "Revati",
    tithi: "Dwadashi",
  },
  {
    date: "November 21, 2026",
    day: "Saturday",
    nakshatra: "Revati",
    tithi: "Dwadashi",
  },
  {
    date: "November 24, 2026",
    day: "Tuesday",
    nakshatra: "Rohini",
    tithi: "Pratipada, Dwitiya",
  },
  {
    date: "November 25, 2026",
    day: "Wednesday",
    nakshatra: "Rohini, Mrigashira",
    tithi: "Dwitiya, Tritiya",
  },
];

const planningTips = [
  {
    lead: "Book your venue early.",
    detail:
      " Since November is the first full month after Chaturmas, venues and popular banquet halls in Patna tend to fill up fast for these specific dates — often months in advance.",
  },
  {
    lead: "Weather works in your favor.",
    detail:
      " November in Bihar sits in the pleasant post-monsoon, pre-winter window — comfortable enough for both indoor and outdoor ceremonies, without the peak-winter chill that hits by late December.",
  },
  {
    lead: "Weigh weekday vs. weekend dates.",
    detail:
      " The November 20–21 pair suits families prioritizing guest turnout; the November 24–25 pair may offer more room to negotiate with vendors and venues, since weekday bookings usually see less competition.",
  },
  {
    lead: "Confirm Kundali compatibility alongside the muhurat.",
    detail:
      " Many families combine the general Panchang-based date with personal horoscope matching (Kundali Milan) before finalizing — worth doing early since it can occasionally shift your preferred date.",
  },
];

const faqs = [
  {
    question: "How many wedding dates are there in November 2026?",
    answer:
      "There are 4 auspicious wedding dates in November 2026: the 20th, 21st, 24th, and 25th.",
  },
  {
    question: "Why do November wedding dates start only in the third week?",
    answer:
      "Chaturmas typically ends in mid-to-late November with Dev Uthani Ekadashi. Auspicious marriage muhurats only become available once this period concludes, which is why dates cluster toward the end of the month.",
  },
  {
    question: "Is November 20–21 or November 24–25 a better choice?",
    answer:
      "Both pairs fall under favorable Nakshatras. November 20–21 (Friday–Saturday) tends to suit families prioritizing guest attendance, while November 24–25 (Tuesday–Wednesday) may offer more flexibility with vendor and venue availability since it's a weekday.",
  },
  {
    question: "Do these dates apply to Patna specifically?",
    answer:
      "The dates and Nakshatra/Tithi details are consistent regardless of location. However, exact ceremony timing (the specific muhurat hours) depends on local sunrise times, so confirm precise timing for Patna with a Panchang tool or your pandit.",
  },
];

export const metadata: Metadata = {
  title: `${META_TITLE} | WeddinPlanner`,
  description: PAGE_DESCRIPTION,
  keywords: KEYWORDS,
  authors: [{ name: ARTICLE_META.author }],
  alternates: {
    canonical: `${getStaticSiteUrl()}${PAGE_PATH}`,
  },
  robots: "index, follow",
  openGraph: {
    title: META_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${getStaticSiteUrl()}${PAGE_PATH}`,
    type: "article",
    siteName: "WeddinPlanner",
    publishedTime: ARTICLE_META.publishedAt,
    modifiedTime: ARTICLE_META.modifiedAt,
    authors: [ARTICLE_META.author],
    images: [
      {
        url: `${getStaticSiteUrl()}${COVER_IMAGE}`,
        alt: COVER_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: PAGE_DESCRIPTION,
    images: [`${getStaticSiteUrl()}${COVER_IMAGE}`],
  },
  other: {
    "article:published_time": ARTICLE_META.publishedAt,
    "article:modified_time": ARTICLE_META.modifiedAt,
    "article:author": ARTICLE_META.author,
  },
};

export default async function November2026Page() {
  const siteUrl = getStaticSiteUrl();
  const canonicalUrl = `${siteUrl}${PAGE_PATH}`;
  const latestArticles = await getArticles(true, { limit: 6 }).catch(() => []);

  return (
    <>
      <Script
        id="muhurat-november-2026-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: `${siteUrl}/`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Muhurat & Calendar",
                item: `${siteUrl}${MUHURAT_BASE_PATH}`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "2026 Wedding Dates",
                item: `${siteUrl}${YEAR_PATH}`,
              },
              {
                "@type": "ListItem",
                position: 4,
                name: "November 2026",
                item: canonicalUrl,
              },
            ],
          }),
        }}
      />

      <Script
        id="muhurat-november-2026-article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildArticleJsonLd({
              title: PAGE_TITLE,
              description: PAGE_DESCRIPTION,
              url: canonicalUrl,
              siteUrl,
              imageUrl: `${siteUrl}${COVER_IMAGE}`,
              imageAlt: COVER_IMAGE_ALT,
              meta: ARTICLE_META,
              keywords: KEYWORDS,
            }),
          ),
        }}
      />

      <Script
        id="muhurat-november-2026-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />

      <article className="min-h-screen bg-main-lighter">
        <MuhuratArticleShell
          currentPath={muhuratMonthPath(2026, "november")}
        >
          <MuhuratBreadcrumb crumbs={monthBreadcrumbs(2026, "november")} />

          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-normal text-main-dark leading-tight">
              {PAGE_TITLE}
            </h1>

            <div className="mt-6 mb-4">
              <Image
                src={COVER_IMAGE}
                alt={COVER_IMAGE_ALT}
                width={1200}
                height={630}
                className="w-full h-auto rounded-lg"
                priority
              />
            </div>

            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <ArticleMetaBar
                author={ARTICLE_META.author}
                publishedAt={ARTICLE_META.publishedAt}
                readingTimeMinutes={ARTICLE_META.readingTimeMinutes}
              />
              <ArticleShare
                title={PAGE_TITLE}
                url={`https://www.weddinplanner.com${PAGE_PATH}`}
                description={PAGE_DESCRIPTION}
              />
            </div>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              November holds a special place in the Indian wedding calendar —
              it&apos;s the month wedding season traditionally reopens after the
              four-month pause of Chaturmas. If you&apos;ve been waiting for
              shubh dates to return before locking in your venue, November 2026
              is where that wait ends.
            </p>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              This page covers every auspicious wedding date in November 2026,
              along with the Nakshatra and Tithi for each, so you can start
              planning with confidence before confirming exact timing with your
              family pandit.
            </p>
          </header>

          <div className="article-content space-y-10">
            <section aria-labelledby="why-november-restarts">
              <h2
                id="why-november-restarts"
                className="text-2xl text-main-dark mb-4"
              >
                Why Wedding Season Restarts in November
              </h2>
              <p>
                <strong>Chaturmas</strong> — the four-month period considered
                inauspicious for weddings and other major ceremonies — ends with{" "}
                <strong>Dev Uthani Ekadashi</strong>, typically falling in
                November. Once this period closes, auspicious marriage muhurats
                become available again, which is why you&apos;ll see a cluster of
                dates in the second half of the month rather than spread evenly
                throughout.
              </p>
              <p className="mt-4">
                This also means November tends to be a high-demand month —
                families who postponed decisions during Chaturmas, plus those who
                specifically wanted a November wedding, are often competing for
                the same handful of dates and the same venues.
              </p>
            </section>

            <section aria-labelledby="november-dates-table">
              <h2
                id="november-dates-table"
                className="text-2xl text-main-dark mb-4"
              >
                November 2026 Auspicious Wedding Dates
              </h2>
              <p className="mb-6">
                There are <strong>4 shubh dates</strong> available for marriage
                in November 2026, all falling in the last third of the month.
              </p>

              <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="bg-main-light text-main-dark">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Date
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Day
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Nakshatra
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Tithi
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {weddingDates.map((row) => (
                      <tr
                        key={row.date}
                        className="border-t border-gray-200 text-gray-700"
                      >
                        <td className="px-4 py-3 font-medium text-main-dark">
                          {row.date}
                        </td>
                        <td className="px-4 py-3">{row.day}</td>
                        <td className="px-4 py-3">{row.nakshatra}</td>
                        <td className="px-4 py-3">{row.tithi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-6 pt-2">
                Looking for year-end dates too? Also check{" "}
                <Link
                  href={muhuratMonthPath(2026, "december")}
                  className="text-main-dark font-medium hover:underline"
                >
                  December 2026 Wedding Dates
                </Link>{" "}
                — the last wedding window of the year with 7 auspicious dates.
              </p>

              <p className="article-note mt-6 pt-2">
                Note: Exact muhurat time windows (the specific hours within each
                date) shift depending on your city&apos;s sunrise time. The dates
                and Nakshatra/Tithi combinations above hold regardless of
                location, but for the precise hour-to-hour ceremony timing in
                Patna, confirm with a local Panchang or your family pandit before
                finalizing.
              </p>
            </section>

            <section aria-labelledby="closer-look">
              <h2 id="closer-look" className="text-2xl text-main-dark mb-4">
                A Closer Look at Each Date
              </h2>
              <figure className="mb-6">
                <Image
                  src={SUPPORTING_IMAGE}
                  alt={SUPPORTING_IMAGE_ALT}
                  width={1200}
                  height={630}
                  className="w-full h-auto rounded-lg"
                />
              </figure>
              <p>
                <strong>November 20–21 (Friday–Saturday)</strong> fall under
                Revati Nakshatra and share the same Dwadashi Tithi, effectively
                forming a connected auspicious window. Since this pair lands on a
                Friday and Saturday, it&apos;s a strong pick if you want better
                guest attendance — most people find it easier to travel for a
                wedding over the weekend.
              </p>
              <p className="mt-4">
                <strong>November 24–25 (Tuesday–Wednesday)</strong> shift into
                Rohini and Mrigashira Nakshatras — both considered highly
                favorable for marriage in Vedic astrology. This is a midweek
                pair, so if you go with these dates, factor in that out-of-town
                guests may need to take leave from work.
              </p>
            </section>

            <section aria-labelledby="planning-tips">
              <h2 id="planning-tips" className="text-2xl text-main-dark mb-4">
                Planning Tips for a November 2026 Wedding
              </h2>
              <ul className="list-disc pl-6 space-y-3">
                {planningTips.map((tip) => (
                  <li key={tip.lead}>
                    <strong>{tip.lead}</strong>
                    {tip.detail}
                  </li>
                ))}
              </ul>
              <p className="mt-6">
                Looking for the full year? See the{" "}
                <Link
                  href={YEAR_PATH}
                  className="text-main-dark font-medium hover:underline"
                >
                  complete 2026 Vivah Muhurat calendar
                </Link>
                .
              </p>
            </section>

            <section
              aria-labelledby="november-2026-faq"
              className="border-t border-gray-200 pt-8"
            >
              <h2
                id="november-2026-faq"
                className="text-2xl text-main-dark mb-4"
              >
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-md border border-gray-200 bg-white px-4 py-3 text-gray-800"
                  >
                    <summary className="cursor-pointer list-none text-base sm:text-lg font-semibold text-main-dark flex items-center justify-between">
                      <span>{faq.question}</span>
                      <span className="ml-3 text-gray-400 group-open:hidden">
                        +
                      </span>
                      <span className="ml-3 text-gray-400 hidden group-open:inline">
                        –
                      </span>
                    </summary>
                    <p className="mt-2 text-sm leading-relaxed text-gray-700">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <footer className="article-note border-t border-gray-200 pt-6">
              <p>
                <strong>Disclaimer:</strong> This calendar is compiled based on
                standard Vedic Panchang Shuddhi calculations. Muhurat traditions
                can vary by region, community, and individual astrological
                consultation. We recommend confirming your final date and exact
                ceremony timing with a qualified pandit or astrologer.
              </p>
            </footer>

            {latestArticles.length > 0 && (
              <section
                aria-labelledby="november-2026-blogs"
                className="border-t border-gray-200 pt-8"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2
                    id="november-2026-blogs"
                    className="text-2xl text-main-dark"
                  >
                    Latest from the Blog
                  </h2>
                  <Link
                    href="/blog"
                    className="text-sm text-main-dark hover:underline"
                  >
                    View all
                  </Link>
                </div>
                <Carousel desktop={2.4} mobile={1.2} initialSize={3}>
                  <LatestBlog articles={latestArticles} />
                </Carousel>
              </section>
            )}
          </div>
        </MuhuratArticleShell>
      </article>
    </>
  );
}
