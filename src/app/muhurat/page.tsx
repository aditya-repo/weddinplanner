import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { getArticles } from "@/lib/articles";
import { getStaticSiteUrl } from "@/lib/site-config";
import {
  MUHURAT_BASE_PATH,
  muhuratMonths2026,
  muhuratMonths2027,
  muhuratMonthHref,
  muhuratRegionHref,
  muhuratRegions,
} from "@/lib/muhurat-links";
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
  hubBreadcrumbs,
} from "@/ui/muhurat/muhurat-breadcrumb";
import { MuhuratArticleShell } from "@/ui/muhurat/muhurat-article-sidebar";

const PAGE_TITLE =
  "Wedding Muhurat & Calendar 2026: Auspicious Marriage Dates Guide";
const PAGE_DESCRIPTION =
  "Find Vivah Muhurat and auspicious wedding dates in 2026. Month-wise Panchang guide, regional traditions, and expert tips for choosing the right Hindu marriage date in India.";

const KEYWORDS = [
  "wedding muhurat 2026",
  "vivah muhurat",
  "auspicious marriage dates 2026",
  "hindu wedding dates 2026",
  "panchang wedding dates",
  "shubh vivah muhurat",
  "wedding calendar 2026 india",
  "marriage muhurat by month",
];

const faqs = [
  {
    question: "What is a Vivah Muhurat?",
    answer:
      "A Vivah Muhurat is an astrologically calculated time window considered ideal for Hindu marriage rituals. It is determined using the Panchang, accounting for Tithi, Nakshatra, Yoga, Karana, Vaar, and planetary positions—especially Jupiter and Venus.",
  },
  {
    question: "Which months have auspicious wedding dates in 2026?",
    answer:
      "Based on traditional Panchang calculations, months with Vivah Muhurat in 2026 include February, March, April, May, June, July, November, and December.",
  },
  {
    question: "Which months have no Vivah Muhurat in 2026?",
    answer:
      "January, August, September, and October typically have no Vivah Muhurat in 2026 due to astrological restrictions such as Chaturmas. Many couples still marry in these months for personal or logistical reasons.",
  },
  {
    question: "Do muhurat dates vary by city or region?",
    answer:
      "Yes. Exact muhurat dates and timings can shift slightly depending on your city's sunrise time and the regional Panchang tradition followed—such as North Indian, Bengali, South Indian, or Mithila calendars.",
  },
];

const COVER_IMAGE = "/muhurat/muhurat-main.webp";
const COVER_IMAGE_ALT =
  "Traditional Hindu wedding ceremony with auspicious muhurat calendar elements";
const SUPPORTING_IMAGE = "/muhurat/muhurat-calendar-1.webp";
const SUPPORTING_IMAGE_ALT =
  "Hindu wedding muhurat calendar showing auspicious marriage dates";

const ARTICLE_META: MuhuratArticleMeta = {
  author: "Sweta Suman",
  publishedAt: MUHURAT_PUBLISH_DATES.hub,
  modifiedAt: MUHURAT_PUBLISH_DATES.hub,
  readingTimeMinutes: 6,
};

export const metadata: Metadata = {
  title: `${PAGE_TITLE} | WeddinPlanner`,
  description: PAGE_DESCRIPTION,
  keywords: KEYWORDS,
  authors: [{ name: ARTICLE_META.author }],
  alternates: {
    canonical: `${getStaticSiteUrl()}${MUHURAT_BASE_PATH}`,
  },
  robots: "index, follow",
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${getStaticSiteUrl()}${MUHURAT_BASE_PATH}`,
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
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [`${getStaticSiteUrl()}${COVER_IMAGE}`],
  },
  other: {
    "article:published_time": ARTICLE_META.publishedAt,
    "article:modified_time": ARTICLE_META.modifiedAt,
    "article:author": ARTICLE_META.author,
  },
};

export default async function MuhuratPage() {
  const siteUrl = getStaticSiteUrl();
  const canonicalUrl = `${siteUrl}${MUHURAT_BASE_PATH}`;
  const latestArticles = await getArticles(true, { limit: 6 }).catch(() => []);

  return (
    <>
      <Script
        id="muhurat-breadcrumb-schema"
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
                item: canonicalUrl,
              },
            ],
          }),
        }}
      />

      <Script
        id="muhurat-article-schema"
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
        id="muhurat-faq-schema"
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
        <MuhuratArticleShell currentPath={MUHURAT_BASE_PATH}>
          <MuhuratBreadcrumb crumbs={hubBreadcrumbs} />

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
                url={`https://weddinplanner.com${MUHURAT_BASE_PATH}`}
                description={PAGE_DESCRIPTION}
              />
            </div>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Choosing the right date for your wedding is one of the first — and
              most important — decisions in Hindu wedding planning. In Vedic
              astrology, a <strong>Vivah Muhurat</strong> (auspicious marriage
              time) is believed to set the tone for a couple&apos;s married life,
              influencing harmony, prosperity, and long-term compatibility. This
              page is your starting point for finding the right wedding date in
              2026, understanding how muhurat is calculated, and navigating
              month-wise and region-wise auspicious dates.
            </p>
          </header>

          <div className="article-content space-y-10">
            <section aria-labelledby="what-is-vivah-muhurat">
              <h2 id="what-is-vivah-muhurat" className="text-2xl text-main-dark mb-4">
                What Is a Vivah Muhurat?
              </h2>
              <p>
                A Vivah Muhurat is an astrologically calculated time window
                considered ideal for performing marriage rituals. It&apos;s
                determined using the <strong>Panchang</strong> (Hindu calendar
                system), which accounts for five key elements:{" "}
                <strong>Tithi</strong> (lunar day),{" "}
                <strong>Nakshatra</strong> (star constellation),{" "}
                <strong>Yoga</strong>, <strong>Karana</strong>, and{" "}
                <strong>Vaar</strong> (weekday).
                Astrologers cross-check these elements against planetary
                positions — particularly the positions of Guru (Jupiter) and
                Shukra (Venus) — since marriages are traditionally avoided when
                these planets are considered weak or &quot;set.&quot;
              </p>
              <p className="mt-4">
                Certain Nakshatras are considered especially favorable for
                marriage, including Rohini, Magha, Uttaraphalguni, Hasta, and
                Swati. When these align with the right tithi and planetary
                positions, that date is marked as auspicious for weddings.
              </p>
              <figure className="mt-6 mb-2">
                <Image
                  src={SUPPORTING_IMAGE}
                  alt={SUPPORTING_IMAGE_ALT}
                  width={1200}
                  height={630}
                  className="w-full h-auto rounded-lg"
                />
              </figure>
            </section>

            <section aria-labelledby="muhurat-2026-overview">
              <h2
                id="muhurat-2026-overview"
                className="text-2xl text-main-dark mb-4"
              >
                Wedding Muhurat Dates in 2026: Month-by-Month Overview
              </h2>
              <p>
                Based on Hindu Panchang calculations, 2026 follows a pattern
                similar to most years — some months have several auspicious
                dates, while a few months have none at all due to specific
                astrological restrictions (such as Chaturmas, when major life
                ceremonies are traditionally paused).
              </p>
              <p className="mt-4">
                <strong>Months with auspicious wedding dates in 2026:</strong>{" "}
                February, March, April, May, June, July, November, and December.
              </p>
              <p className="mt-4">
                <strong>Months with no Vivah Muhurat in 2026:</strong> January,
                August, September, and October.
              </p>
              <p className="mt-4">
                This doesn&apos;t mean weddings can&apos;t happen in these months
                — many couples still marry during this period for personal,
                seasonal, or logistical reasons, or opt for an{" "}
                <strong>Abujh Muhurat</strong> (a small set of days considered
                universally auspicious without needing individual astrological
                verification).
              </p>
              <p className="article-note mt-6 pt-2">
                Note: Exact muhurat dates and timings shift slightly depending on
                your city&apos;s sunrise time and local Panchang. We recommend
                cross-checking exact dates with a family pandit or a verified
                Panchang source closer to your planned wedding month, since some
                listings vary by a day depending on the calculation method used.
              </p>
              <p className="mt-4">
                <Link
                  href={`${MUHURAT_BASE_PATH}/2026`}
                  className="text-main-dark font-medium hover:underline"
                >
                  View all 2026 wedding muhurat dates →
                </Link>
              </p>
            </section>

            <section aria-labelledby="explore-by-month">
              <h2 id="explore-by-month" className="text-2xl text-main-dark mb-4">
                Explore by Month
              </h2>
              <p className="mb-4">
                Planning ahead? See the{" "}
                <Link
                  href={`${MUHURAT_BASE_PATH}/2027`}
                  className="text-main-dark font-medium hover:underline"
                >
                  full 2027 wedding dates calendar
                </Link>
                , or open a month:
              </p>
              <ul className="mb-8 grid gap-2 sm:grid-cols-2">
                {muhuratMonths2027.map((month) => (
                  <li key={month.slug}>
                    <Link
                      href={muhuratMonthHref(2027, month.slug)}
                      className="text-main-dark hover:underline"
                    >
                      {month.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mb-4">
                Browse detailed auspicious dates and timings for each month of
                2026:
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {muhuratMonths2026.map((month) => (
                  <li key={month.slug}>
                    <Link
                      href={muhuratMonthHref(2026, month.slug)}
                      className="text-main-dark hover:underline"
                    >
                      {month.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="explore-by-region">
              <h2 id="explore-by-region" className="text-2xl text-main-dark mb-4">
                Explore by Region &amp; Tradition
              </h2>
              <p className="mb-4">
                Muhurat calculation can vary slightly by regional Panchang
                tradition. Explore auspicious dates as followed in:
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {muhuratRegions.map((region) => (
                  <li key={region.slug}>
                    <Link
                      href={muhuratRegionHref(region.slug)}
                      className="text-main-dark hover:underline"
                    >
                      {region.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="no-muhurat-guide">
              <h2 id="no-muhurat-guide" className="text-2xl text-main-dark mb-4">
                What If There&apos;s No Muhurat for Your Preferred Date?
              </h2>
              <p>
                Not every couple follows muhurat strictly, and that&apos;s
                completely fine. Many couples today choose dates based on venue
                availability, family convenience, or simply personal significance
                — and a growing number opt for <strong>court marriages</strong>{" "}
                or civil ceremonies without a religious muhurat at all. If this
                is you, our{" "}
                <Link
                  href="/coming-soon/no-muhurat-wedding-planning-guide"
                  className="text-main-dark hover:underline"
                >
                  No-Muhurat Wedding Planning Guide
                </Link>{" "}
                covers what to consider instead.
              </p>
            </section>

            <section aria-labelledby="plan-around-date">
              <h2 id="plan-around-date" className="text-2xl text-main-dark mb-4">
                Plan Around Your Date
              </h2>
              <p className="mb-4">
                Once you&apos;ve shortlisted a date, the real planning begins.
                Explore our related guides:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <Link
                    href="/coming-soon/wedding-budget-guide-2026"
                    className="text-main-dark hover:underline"
                  >
                    Wedding Budget Guide 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/coming-soon/wedding-planning-checklist"
                    className="text-main-dark hover:underline"
                  >
                    Wedding Planning Checklist
                  </Link>
                </li>
                <li>
                  <Link
                    href="/coming-soon/wedding-season-overview-2026"
                    className="text-main-dark hover:underline"
                  >
                    Wedding Season Overview 2026
                  </Link>
                </li>
              </ul>
            </section>

            <section
              aria-labelledby="muhurat-faq"
              className="border-t border-gray-200 pt-8"
            >
              <h2 id="muhurat-faq" className="text-2xl text-main-dark mb-4">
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
                <strong>Disclaimer:</strong> Muhurat dates are based on
                traditional Vedic astrology and Panchang calculations. They are
                offered as general guidance for wedding planning and should be
                confirmed with a qualified astrologer or family priest for your
                specific birth details and location before finalizing your wedding
                date.
              </p>
            </footer>

            {latestArticles.length > 0 && (
              <section
                aria-labelledby="muhurat-latest-blogs"
                className="border-t border-gray-200 pt-8"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2
                    id="muhurat-latest-blogs"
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
