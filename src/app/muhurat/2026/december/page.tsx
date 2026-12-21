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

const PAGE_TITLE = "December 2026 Wedding Dates: Vivah Muhurat Calendar";
const META_TITLE =
  "December 2026 Wedding Dates | Shubh Vivah Muhurat Calendar";
const PAGE_DESCRIPTION =
  "Auspicious wedding dates in December 2026 as per the Hindu Panchang — dates, Nakshatra, Tithi, and why this is the last wedding window of the year.";

const KEYWORDS = [
  "december 2026 wedding dates",
  "december 2026 vivah muhurat",
  "shubh vivah muhurat december 2026",
  "auspicious marriage dates december 2026",
  "hindu wedding dates december 2026",
  "panchang wedding dates december",
  "year end wedding dates 2026",
];

const PAGE_PATH = muhuratMonthPath(2026, "december");
const YEAR_PATH = `${MUHURAT_BASE_PATH}/2026`;

const COVER_IMAGE = "/muhurat/muhurat-dec-2026.webp";
const COVER_IMAGE_ALT =
  "December 2026 Vivah Muhurat calendar showing auspicious Hindu wedding dates";
const SUPPORTING_IMAGE = "/muhurat/muhurat-dec-other.webp";
const SUPPORTING_IMAGE_ALT =
  "December 2026 auspicious wedding dates with Nakshatra and Tithi details";

const ARTICLE_META: MuhuratArticleMeta = {
  author: "Sweta Suman",
  publishedAt: MUHURAT_PUBLISH_DATES.december2026,
  modifiedAt: MUHURAT_PUBLISH_DATES.december2026,
  readingTimeMinutes: 6,
};

const weddingDates = [
  {
    date: "December 1, 2026",
    day: "Tuesday",
    nakshatra: "Uttara Phalguni",
    tithi: "Navami",
  },
  {
    date: "December 2, 2026",
    day: "Wednesday",
    nakshatra: "Uttara Phalguni, Hasta",
    tithi: "Navami, Dashami",
  },
  {
    date: "December 3, 2026",
    day: "Thursday",
    nakshatra: "Hasta",
    tithi: "Ekadashi",
  },
  {
    date: "December 4, 2026",
    day: "Friday",
    nakshatra: "Swati",
    tithi: "Dwadashi",
  },
  {
    date: "December 5, 2026",
    day: "Saturday",
    nakshatra: "Swati",
    tithi: "Dwadashi, Trayodashi",
  },
  {
    date: "December 11, 2026",
    day: "Friday",
    nakshatra: "Uttara Ashadha",
    tithi: "Tritiya, Chaturthi",
  },
  {
    date: "December 12, 2026",
    day: "Saturday",
    nakshatra: "Uttara Ashadha",
    tithi: "Chaturthi",
  },
];

const demandReasons = [
  {
    lead: "It's the last window of the year.",
    detail:
      " Families who've been waiting through Chaturmas and the thinner November calendar often converge on December, since it's their last chance before the gap heading into 2027.",
  },
  {
    lead: "Weather favors big outdoor weddings.",
    detail:
      " By December, Bihar is fully into winter — cool, dry, comfortable evenings that are ideal for both daytime and night ceremonies, without the heat that limits venue options earlier in the year.",
  },
  {
    lead: "Year-end holidays help guest attendance.",
    detail:
      " Many guests have year-end leave or school holidays, making travel easier — which is part of why the weekend-adjacent dates in this calendar (Dec 4–5 and Dec 11–12) tend to be requested first.",
  },
];

const planningTips = [
  {
    lead: "Lock your venue as early as possible.",
    detail:
      " With only 7 dates available and high seasonal demand, popular banquet halls and outdoor venues in Patna can be booked out months in advance for these specific dates.",
  },
  {
    lead: "The Dec 1–5 window offers the most flexibility.",
    detail:
      " Since it spans five consecutive days rather than a single date, you have more room to negotiate with vendors on availability and pricing compared to a single-day rush.",
  },
  {
    lead: "Expect premium pricing.",
    detail:
      " Peak-season demand typically pushes up rates for caterers, decorators, and photographers — booking early can help you lock in better rates before prices rise closer to the date.",
  },
  {
    lead: "Confirm Kundali compatibility early.",
    detail:
      " If you're combining the general Panchang date with personal horoscope matching, do this well before December — last-minute changes are harder to accommodate once vendors are booked.",
  },
];

const faqs = [
  {
    question: "How many wedding dates are there in December 2026?",
    answer:
      "There are 7 auspicious wedding dates in December 2026: December 1 through 5, and December 11–12.",
  },
  {
    question:
      "Which is the best window in December 2026 — the 1st–5th or the 11th–12th?",
    answer:
      "Both are auspicious. The December 1–5 stretch offers more flexibility since it spans five consecutive days, while December 11–12 is a shorter, later window if you need extra planning time.",
  },
  {
    question: "Are there any wedding dates after December 12, 2026?",
    answer:
      "No. The rest of December falls under a prohibited solar month period. The next auspicious wedding dates begin in January 2027.",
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

export default async function December2026Page() {
  const siteUrl = getStaticSiteUrl();
  const canonicalUrl = `${siteUrl}${PAGE_PATH}`;
  const latestArticles = await getArticles(true, { limit: 6 }).catch(() => []);

  return (
    <>
      <Script
        id="muhurat-december-2026-breadcrumb-schema"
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
                name: "December 2026",
                item: canonicalUrl,
              },
            ],
          }),
        }}
      />

      <Script
        id="muhurat-december-2026-article-schema"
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
        id="muhurat-december-2026-faq-schema"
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
          currentPath={muhuratMonthPath(2026, "december")}
        >
          <MuhuratBreadcrumb crumbs={monthBreadcrumbs(2026, "december")} />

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
              December closes out the 2026 wedding season — and it does so with
              one of the year&apos;s most convenient stretches of consecutive
              auspicious dates. If you&apos;ve been holding off on picking a
              date, December 2026 offers a rare five-day run at the start of the
              month, followed by one more weekend window before the calendar goes
              quiet until 2027.
            </p>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              This page covers every shubh wedding date in December 2026, along
              with the Nakshatra and Tithi for each, so you can plan ahead of the
              peak year-end rush.
            </p>
          </header>

          <div className="article-content space-y-10">
            <section aria-labelledby="december-dates-table">
              <h2
                id="december-dates-table"
                className="text-2xl text-main-dark mb-4"
              >
                December 2026 Auspicious Wedding Dates
              </h2>
              <p className="mb-6">
                There are <strong>7 shubh dates</strong> available for marriage
                in December 2026, split across two clusters.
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

              <figure className="mt-6 mb-2">
                <Image
                  src={SUPPORTING_IMAGE}
                  alt={SUPPORTING_IMAGE_ALT}
                  width={1200}
                  height={630}
                  className="w-full h-auto rounded-lg"
                />
              </figure>

              <p className="article-note mt-6 pt-2">
                Note: Exact muhurat time windows (the specific hours within each
                date) shift depending on your city&apos;s sunrise time. The dates
                and Nakshatra/Tithi combinations above hold regardless of
                location, but for precise hour-to-hour ceremony timing in Patna,
                confirm with a local Panchang or your family pandit before
                finalizing.
              </p>
            </section>

            <section aria-labelledby="closer-look">
              <h2 id="closer-look" className="text-2xl text-main-dark mb-4">
                A Closer Look at the Two Clusters
              </h2>
              <p>
                <strong>December 1–5 (Tuesday–Saturday)</strong> is the standout
                window of the month — five consecutive auspicious days, which is
                unusually generous compared to most months in 2026. It moves
                through Uttara Phalguni, Hasta, and Swati Nakshatras as the days
                progress, and conveniently ends on a Saturday, making it easy for
                weekend guest travel.
              </p>
              <p className="mt-4">
                <strong>December 11–12 (Friday–Saturday)</strong> is a second,
                shorter window under Uttara Ashadha Nakshatra — also a
                Friday-Saturday pair, which again favors better guest turnout for
                families choosing this later date.
              </p>
              <p className="mt-4">
                After December 12, there are no further auspicious wedding dates
                for the rest of 2026 — the remainder of the month falls under a
                prohibited solar month period. Wedding season resumes with fresh
                muhurat dates in January 2027.
              </p>
            </section>

            <section aria-labelledby="high-demand">
              <h2 id="high-demand" className="text-2xl text-main-dark mb-4">
                Why December Sees High Demand
              </h2>
              <p className="mb-4">
                December is consistently one of the busiest wedding months in
                India, and 2026 is no exception, for a few overlapping reasons:
              </p>
              <ul className="list-disc pl-6 space-y-3">
                {demandReasons.map((item) => (
                  <li key={item.lead}>
                    <strong>{item.lead}</strong>
                    {item.detail}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="planning-tips">
              <h2 id="planning-tips" className="text-2xl text-main-dark mb-4">
                Planning Tips for a December 2026 Wedding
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
              aria-labelledby="december-2026-faq"
              className="border-t border-gray-200 pt-8"
            >
              <h2
                id="december-2026-faq"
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
                aria-labelledby="december-2026-blogs"
                className="border-t border-gray-200 pt-8"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2
                    id="december-2026-blogs"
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
