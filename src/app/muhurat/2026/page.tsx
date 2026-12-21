import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { getArticles } from "@/lib/articles";
import { getStaticSiteUrl } from "@/lib/site-config";
import { MUHURAT_BASE_PATH, muhuratMonths2026, muhuratMonthHref } from "@/lib/muhurat-links";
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
  yearBreadcrumbs,
} from "@/ui/muhurat/muhurat-breadcrumb";
import { MuhuratArticleShell } from "@/ui/muhurat/muhurat-article-sidebar";

const PAGE_TITLE =
  "2026 Wedding Dates: Complete Vivah Muhurat Calendar for Your Big Day";
const META_TITLE = "2026 Wedding Dates in India | Shubh Vivah Muhurat Calendar";
const PAGE_DESCRIPTION =
  "Full list of auspicious wedding dates in 2026 as per the Hindu Panchang — month-wise Vivah Muhurat, Nakshatra details, and months to avoid. Plan your big day with confidence.";

const KEYWORDS = [
  "2026 wedding dates",
  "vivah muhurat 2026",
  "shubh vivah muhurat calendar",
  "auspicious marriage dates 2026",
  "hindu wedding dates 2026 india",
  "panchang wedding calendar 2026",
  "wedding muhurat month wise 2026",
];

const PAGE_PATH = `${MUHURAT_BASE_PATH}/2026`;

type MonthSection = {
  slug: string;
  heading: string;
  datesLabel?: string;
  dates?: string;
  body: string;
  hasDates: boolean;
};

const monthSections: MonthSection[] = [
  {
    slug: "january",
    heading: "January 2026",
    hasDates: false,
    body: "No shubh dates available. Venus (Shukra) remains in an unfavorable position through the entire month, which is why January is skipped for weddings this year.",
  },
  {
    slug: "february",
    heading: "February 2026 — 11 auspicious dates",
    hasDates: true,
    dates: "5, 6, 8, 9, 10, 12, 13, 14, 19, 20, 25",
    body: "February is one of the strongest wedding months in 2026 — a good pick if you want more flexibility in choosing venues and vendors before peak season demand kicks in.",
  },
  {
    slug: "march",
    heading: "March 2026 — 9 auspicious dates",
    hasDates: true,
    dates: "1, 2, 3, 6, 7, 8, 9, 11, 13",
    body: "Dates cluster in the first two weeks of March; the rest of the month falls under a prohibited solar month period.",
  },
  {
    slug: "april",
    heading: "April 2026 — 10 auspicious dates",
    hasDates: true,
    dates: "14, 15, 19, 20, 25, 26, 27, 28, 29, 30",
    body: "A strong second wedding season month, with a good spread across the second half of April.",
  },
  {
    slug: "may",
    heading: "May 2026 — 6 auspicious dates",
    hasDates: true,
    dates: "1, 2, 3, 5, 7, 13",
    body: "Dates thin out toward mid-May as the Adhika (leap) lunar month begins, which rules out the rest of the month.",
  },
  {
    slug: "june",
    heading: "June 2026 — 11 auspicious dates",
    hasDates: true,
    dates: "18, 20, 21, 22, 23, 24, 26, 27, 28, 29, 30",
    body: "June sees a strong cluster of dates in the back half of the month, right before Chaturmas restrictions begin.",
  },
  {
    slug: "july",
    heading: "July 2026 — 2 auspicious dates",
    hasDates: true,
    dates: "6, 11",
    body: "Only two dates this month, as Guru Tara (Jupiter) enters combustion for most of July.",
  },
  {
    slug: "august",
    heading: "August 2026",
    hasDates: false,
    body: "No shubh dates available. Jupiter remains combust for the first half of the month, and Chaturmas restrictions cover the rest.",
  },
  {
    slug: "september",
    heading: "September 2026",
    hasDates: false,
    body: "No shubh dates available. This falls entirely within the Chaturmas period, when weddings are traditionally avoided.",
  },
  {
    slug: "october",
    heading: "October 2026",
    hasDates: false,
    body: "No shubh dates available. Venus enters combustion through most of the month, continuing the pause on marriage muhurats.",
  },
  {
    slug: "november",
    heading: "November 2026 — 4 auspicious dates",
    hasDates: true,
    dates: "20, 21, 24, 25",
    body: "Wedding season resumes in the second half of November, right after Chaturmas ends with Dev Uthani Ekadashi.",
  },
  {
    slug: "december",
    heading: "December 2026 — 7 auspicious dates",
    hasDates: true,
    dates: "1, 2, 3, 4, 5, 11, 12",
    body: "A solid closing month for 2026 weddings, with dates concentrated in the first two weeks before the solar month restriction sets in for the rest of December.",
  },
];

const determinationFactors = [
  {
    name: "Nakshatra",
    detail:
      "the lunar mansion the moon occupies that day. Certain Nakshatras like Rohini, Uttara Phalguni, Hasta, Swati, and Anuradha are considered favorable for marriage.",
  },
  {
    name: "Tithi",
    detail:
      "the lunar day, since some tithis are avoided for auspicious ceremonies.",
  },
  {
    name: "Solar and Lunar month restrictions",
    detail:
      "periods like Chaturmas (the four-month period when Lord Vishnu is believed to be in cosmic sleep) are avoided entirely for weddings.",
  },
  {
    name: "Guru Tara and Shukra Tara",
    detail:
      'when Jupiter or Venus are combust (astronomically "set" or too close to the sun), marriage rituals are avoided, since both planets are considered significant for married life.',
  },
  {
    name: "Prohibited Yogas",
    detail:
      "certain planetary combinations are considered inauspicious and can rule out an otherwise good-looking date.",
  },
];

const restrictions = [
  {
    name: "Chaturmas",
    detail:
      "(roughly mid-July to mid-November, varies by year) — the traditional four-month period considered inauspicious for weddings and other major life ceremonies.",
  },
  {
    name: "Planet combustion (Shukra Asta / Guru Asta)",
    detail:
      "— when Venus or Jupiter are too close to the sun from Earth's viewpoint, they're considered too weak astrologically to bless a marriage.",
  },
  {
    name: "Adhika Maas (leap lunar month)",
    detail:
      "— an extra lunar month added periodically to align the lunar and solar calendars; auspicious ceremonies are paused during it.",
  },
  {
    name: "Prohibited solar month transitions",
    detail:
      "— short windows around solar month changes that are excluded from muhurat calculations.",
  },
];

const planningTips = [
  {
    lead: "Book venues early for February, April, and June",
    detail:
      "— these are the highest-density months in 2026, which means the best banquet halls and outdoor venues will get reserved months in advance.",
  },
  {
    lead: "December dates are compressed into the first two weeks",
    detail:
      "— if you're eyeing a winter wedding, don't wait to lock your venue.",
  },
  {
    lead: "Always confirm the exact muhurat time for your city.",
    detail:
      " The date being auspicious is only half the picture — the specific hour-long (or sometimes just minutes-long) window within that date matters just as much, and this shifts based on your city's sunrise time.",
  },
  {
    lead: "Cross-check with your family pandit before finalizing.",
    detail:
      " This calendar reflects standard Panchang Shuddhi calculations, but many families also check personal horoscope compatibility (Kundali Milan) alongside the general muhurat before settling on a final date.",
  },
];

const faqs = [
  {
    question: "Why are there no wedding dates in January 2026?",
    answer:
      "Venus (Shukra) is in an astrologically unfavorable position for the entire month, which rules out auspicious marriage muhurats throughout January.",
  },
  {
    question: "Which month has the most wedding dates in 2026?",
    answer:
      "February and June are tied with 11 auspicious dates each, making them the strongest months for weddings in 2026.",
  },
  {
    question: "Can I get married on a date not listed here?",
    answer:
      "Some families do marry outside traditional muhurat dates, particularly for court marriages or based on personal astrological consultation. This calendar reflects standard Panchang-based auspicious dates, but a personal consultation with an astrologer can factor in your specific horoscope.",
  },
  {
    question: "Do these dates apply across all regions of India?",
    answer:
      "The dates themselves are generally consistent, but exact muhurat timings (the specific hours) vary by city based on local sunrise times. Always verify timing for your specific location before finalizing.",
  },
];

const COVER_IMAGE = "/muhurat/muhurat-2026-main.webp";
const COVER_IMAGE_ALT =
  "2026 Vivah Muhurat calendar showing auspicious Hindu wedding dates in India";
const MONTHS_TO_AVOID_IMAGE = "/muhurat/muhurat-2026-other.webp";
const MONTHS_TO_AVOID_IMAGE_ALT =
  "Months to avoid for weddings in 2026 due to Chaturmas and planetary restrictions";
const MONTH_BY_MONTH_IMAGE = "/muhurat/muhurat-2026-other-2.webp";
const MONTH_BY_MONTH_IMAGE_ALT =
  "Month-by-month auspicious wedding dates calendar for 2026";

const ARTICLE_META: MuhuratArticleMeta = {
  author: "Sweta Suman",
  publishedAt: MUHURAT_PUBLISH_DATES.year2026,
  modifiedAt: MUHURAT_PUBLISH_DATES.year2026,
  readingTimeMinutes: 9,
};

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

export default async function WeddingDates2026Page() {
  const siteUrl = getStaticSiteUrl();
  const canonicalUrl = `${siteUrl}${PAGE_PATH}`;
  const latestArticles = await getArticles(true, { limit: 6 }).catch(() => []);

  return (
    <>
      <Script
        id="muhurat-2026-breadcrumb-schema"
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
                item: canonicalUrl,
              },
            ],
          }),
        }}
      />

      <Script
        id="muhurat-2026-article-schema"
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
        id="muhurat-2026-faq-schema"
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
        <MuhuratArticleShell currentPath={`${MUHURAT_BASE_PATH}/2026`}>
          <MuhuratBreadcrumb crumbs={yearBreadcrumbs(2026)} />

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
              Choosing the right date is one of the first — and most emotional —
              decisions in Indian wedding planning. Long before the venue is
              booked or the guest list is finalized, most families sit down with
              a Panchang to ask one question: when is it auspicious to get
              married in 2026?
            </p>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              This guide brings together the complete{" "}
              <strong>2026 Vivah Muhurat calendar</strong> — every shubh
              (auspicious) marriage date for the year, organized month by month,
              along with the Nakshatra and Tithi associated with each date.
              Whether you&apos;re a couple planning your own wedding or a family
              finalizing dates for your children, this calendar gives you a
              reliable starting point before you consult your family astrologer
              or pandit for final confirmation.
            </p>
          </header>

          <div className="article-content space-y-10">
            <section aria-labelledby="how-muhurat-determined">
              <h2
                id="how-muhurat-determined"
                className="text-2xl text-main-dark mb-4"
              >
                How Vivah Muhurat Dates Are Determined
              </h2>
              <p>
                An auspicious wedding date isn&apos;t picked at random — it
                comes from a process called{" "}
                <strong>Panchang Shuddhi</strong>, where astrologers examine
                several factors together before marking a date as shubh:
              </p>
              <ul className="mt-4 list-disc pl-6 space-y-3">
                {determinationFactors.map((factor) => (
                  <li key={factor.name}>
                    <strong>{factor.name}</strong> — {factor.detail}
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                Because of how many variables go into this, even a date that
                looks fine on a regular calendar can be unsuitable once all five
                factors are checked together — which is exactly why families
                rely on a proper Panchang rather than guessing from the lunar
                calendar alone.
              </p>
            </section>

            <section aria-labelledby="month-by-month-2026">
              <h2
                id="month-by-month-2026"
                className="text-2xl text-main-dark mb-4"
              >
                2026 Wedding Dates: Month-by-Month
              </h2>
              <p className="mb-6">
                Here&apos;s the complete list of auspicious wedding dates for
                2026. Exact muhurat time windows (the specific hours within each
                date) shift slightly depending on your city&apos;s sunrise time —
                so for your final ceremony timing, cross-check with a Panchang
                set to Patna, or confirm with your family pandit.
              </p>
              <figure className="mb-8">
                <Image
                  src={MONTH_BY_MONTH_IMAGE}
                  alt={MONTH_BY_MONTH_IMAGE_ALT}
                  width={1200}
                  height={630}
                  className="w-full h-auto rounded-lg"
                />
              </figure>

              <div className="space-y-8">
                {monthSections.map((month) => (
                  <div key={month.slug}>
                    <h3 className="text-xl text-main-dark mb-2">
                      <Link
                        href={muhuratMonthHref(2026, month.slug)}
                        className="hover:underline"
                      >
                        {month.heading}
                      </Link>
                    </h3>
                    {month.hasDates && month.dates && (
                      <p className="mb-2 text-lg font-semibold text-main-dark tracking-wide">
                        {month.dates}
                      </p>
                    )}
                    <p>{month.body}</p>
                  </div>
                ))}
              </div>

              <p className="mt-6">
                Browse individual month guides:{" "}
                {muhuratMonths2026.map((month, index) => (
                  <span key={month.slug}>
                    <Link
                      href={muhuratMonthHref(2026, month.slug)}
                      className="text-main-dark hover:underline"
                    >
                      {month.name.replace(" Wedding Dates", "")}
                    </Link>
                    {index < muhuratMonths2026.length - 1 ? " · " : ""}
                  </span>
                ))}
              </p>
            </section>

            <section aria-labelledby="months-to-avoid">
              <h2
                id="months-to-avoid"
                className="text-2xl text-main-dark mb-4"
              >
                Months to Avoid in 2026 — and Why
              </h2>
              <p className="mb-4">
                If you&apos;re wondering why entire months disappear from the
                calendar, it comes down to four recurring restrictions:
              </p>
              <figure className="mb-6">
                <Image
                  src={MONTHS_TO_AVOID_IMAGE}
                  alt={MONTHS_TO_AVOID_IMAGE_ALT}
                  width={1200}
                  height={630}
                  className="w-full h-auto rounded-lg"
                />
              </figure>
              <ul className="list-disc pl-6 space-y-3">
                {restrictions.map((item) => (
                  <li key={item.name}>
                    <strong>{item.name}</strong> {item.detail}
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                This is exactly why{" "}
                <strong>January, August, September, and October</strong> have
                zero auspicious wedding dates in 2026 — each month falls under
                one or more of these restrictions.
              </p>
            </section>

            <section aria-labelledby="planning-around-dates">
              <h2
                id="planning-around-dates"
                className="text-2xl text-main-dark mb-4"
              >
                Planning Around These Dates
              </h2>
              <p className="mb-4">
                A few practical tips once you&apos;ve shortlisted a date from
                this calendar:
              </p>
              <ul className="list-disc pl-6 space-y-3">
                {planningTips.map((tip) => (
                  <li key={tip.lead}>
                    <strong>{tip.lead}</strong>
                    {tip.detail}
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="wedding-dates-2026-faq"
              className="border-t border-gray-200 pt-8"
            >
              <h2
                id="wedding-dates-2026-faq"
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
                aria-labelledby="wedding-dates-2026-blogs"
                className="border-t border-gray-200 pt-8"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2
                    id="wedding-dates-2026-blogs"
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
