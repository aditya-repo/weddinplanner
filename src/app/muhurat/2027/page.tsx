import type { Metadata } from "next";
import Image from "next/image";
import { getStaticSiteUrl } from "@/lib/site-config";
import { MUHURAT_BASE_PATH } from "@/lib/muhurat-links";
import { buildArticleJsonLd, MUHURAT_PUBLISH_DATES } from "@/lib/muhurat-article-meta";
import {
  dayOfMonth,
  getDates2027,
  isWeekend,
  joinList,
  month2027Path,
  months2027,
  totalDates2027,
  weekday,
} from "@/lib/muhurat-2027";
import ArticleMetaBar from "@/ui/muhurat/article-meta-bar";
import ArticleShare from "@/ui/muhurat/article-share";
import MuhuratBreadcrumb, { yearBreadcrumbs } from "@/ui/muhurat/muhurat-breadcrumb";
import { MuhuratArticleShell } from "@/ui/muhurat/muhurat-article-sidebar";
import {
  breadcrumbSchema,
  FaqSection,
  faqSchema,
  JsonLd,
  MuhuratDisclaimer,
  TextLink,
} from "@/ui/muhurat/muhurat-2027-parts";

const PAGE_PATH = `${MUHURAT_BASE_PATH}/2027`;
const PAGE_TITLE = "2027 Wedding Dates: Complete Vivah Muhurat Calendar";
const META_TITLE = "2027 Wedding Dates | Shubh Vivah Muhurat 2027 Month-Wise";
const DESCRIPTION = `All ${totalDates2027} auspicious Hindu wedding dates in 2027, month by month, with muhurat timings, Nakshatra and Tithi, plus the months to avoid.`;
const KEYWORDS = [
  "2027 wedding dates",
  "vivah muhurat 2027",
  "shubh vivah muhurat 2027",
  "marriage dates 2027",
  "shaadi muhurat 2027",
  "auspicious wedding dates 2027",
  "hindu wedding dates 2027",
];
const COVER_IMAGE = "/muhurat/muhurat-main.webp";
const COVER_ALT = "Decorated Hindu wedding mandap at dusk with a Panchang chart in the sky";
const SUPPORTING_IMAGE = "/muhurat/muhurat-2026-other-2.webp";
const META = {
  author: "Sweta Suman",
  publishedAt: MUHURAT_PUBLISH_DATES.year2027,
  modifiedAt: MUHURAT_PUBLISH_DATES.year2027,
  readingTimeMinutes: 6,
};

const rows = months2027.map((month) => ({ month, dates: getDates2027(month.slug) }));
const openMonths = rows.filter((r) => r.dates.length > 0);
const closedMonths = rows.filter((r) => r.dates.length === 0);
const busiest = [...rows].sort((a, b) => b.dates.length - a.dates.length)[0];
const weekendCount = rows.flatMap((r) => r.dates).filter((d) => isWeekend(d.date)).length;

const faqs = [
  {
    question: "How many wedding dates are there in 2027?",
    answer: `This calendar lists ${totalDates2027} Vivah Muhurat dates in 2027, spread over ${openMonths.length} months. ${weekendCount} of them fall on a Saturday or Sunday.`,
  },
  {
    question: "Which month has the most wedding dates in 2027?",
    answer: `${busiest.month.name} 2027 has the most, with ${busiest.dates.length} dates, including Akshaya Tritiya on 9 May.`,
  },
  {
    question: "Which months have no wedding dates in 2027?",
    answer: `${joinList(closedMonths.map((r) => r.month.name))} 2027 have no Vivah Muhurat, because they fall within Chaturmas, which runs from 14 July to 10 November 2027.`,
  },
  {
    question: "When is Kharmas in 2027?",
    answer:
      "Weddings pause until Makar Sankranti in mid-January, again from 15 March to 14 April while the Sun is in Pisces, and from 16 December 2027 while the Sun is in Sagittarius.",
  },
  {
    question: "Why does another calendar show slightly different dates?",
    answer:
      "Panchangs can use different rules, regional traditions and city sunrise times, so a date may differ by a day or be left out. Ask your family pandit which Panchang your community follows.",
  },
];

export const metadata: Metadata = {
  title: `${META_TITLE} | Weddin Planner`,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  authors: [{ name: META.author }],
  alternates: { canonical: `${getStaticSiteUrl()}${PAGE_PATH}` },
  robots: "index, follow",
  openGraph: {
    title: META_TITLE,
    description: DESCRIPTION,
    url: `${getStaticSiteUrl()}${PAGE_PATH}`,
    type: "article",
    siteName: "Weddin Planner",
    publishedTime: META.publishedAt,
    modifiedTime: META.modifiedAt,
    authors: [META.author],
    images: [{ url: `${getStaticSiteUrl()}${COVER_IMAGE}`, alt: COVER_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: DESCRIPTION,
    images: [`${getStaticSiteUrl()}${COVER_IMAGE}`],
  },
};

export default function Muhurat2027Page() {
  const siteUrl = getStaticSiteUrl();
  const url = `${siteUrl}${PAGE_PATH}`;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${siteUrl}/` },
          { name: "Muhurat & Calendar", url: `${siteUrl}${MUHURAT_BASE_PATH}` },
          { name: "2027 Wedding Dates", url },
        ])}
      />
      <JsonLd
        data={buildArticleJsonLd({
          title: PAGE_TITLE,
          description: DESCRIPTION,
          url,
          siteUrl,
          imageUrl: `${siteUrl}${COVER_IMAGE}`,
          imageAlt: COVER_ALT,
          meta: META,
          keywords: KEYWORDS,
        })}
      />
      <JsonLd data={faqSchema(faqs)} />

      <article className="min-h-screen bg-main-lighter">
        <MuhuratArticleShell currentPath={PAGE_PATH}>
          <MuhuratBreadcrumb crumbs={yearBreadcrumbs(2027)} />

          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-normal text-main-dark leading-tight">
              {PAGE_TITLE}
            </h1>
            <div className="mt-6 mb-4">
              <Image
                src={COVER_IMAGE}
                alt={COVER_ALT}
                width={1200}
                height={630}
                sizes="(min-width: 768px) 760px, 100vw"
                className="w-full h-auto rounded-lg"
                priority
              />
            </div>
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <ArticleMetaBar
                author={META.author}
                publishedAt={META.publishedAt}
                readingTimeMinutes={META.readingTimeMinutes}
              />
              <ArticleShare
                title={PAGE_TITLE}
                url={`https://weddinplanner.com${PAGE_PATH}`}
                description={DESCRIPTION}
              />
            </div>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Planning a wedding in 2027? There are{" "}
              <strong>{totalDates2027} Vivah Muhurat dates</strong> to choose
              from, spread over {openMonths.length} months. {busiest.month.name}{" "}
              has the most, with {busiest.dates.length}, while{" "}
              {joinList(closedMonths.map((r) => r.month.name))} have none.
            </p>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              Use the calendar below to compare months, then open a month to see
              the muhurat timing, Nakshatra and Tithi for every date.
            </p>
          </header>

          <div className="article-content space-y-10">
            <section aria-labelledby="dates-at-a-glance">
              <h2 id="dates-at-a-glance" className="text-2xl text-main-dark mb-4">
                2027 Vivah Muhurat Dates at a Glance
              </h2>
              <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
                <table className="!table w-full min-w-[520px] text-left text-sm">
                  <thead className="bg-main-light text-main-dark">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Month</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Total</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Wedding dates</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(({ month, dates }) => (
                      <tr key={month.slug} className="border-t border-gray-200 text-gray-700 align-top">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <TextLink href={month2027Path(month.slug)}>{month.name} 2027</TextLink>
                        </td>
                        <td className="px-4 py-3">{dates.length}</td>
                        <td className="px-4 py-3">
                          {dates.length
                            ? dates.map((d) => dayOfMonth(d.date)).join(", ")
                            : "No Vivah Muhurat (Chaturmas)"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section aria-labelledby="month-by-month">
              <h2 id="month-by-month" className="text-2xl text-main-dark mb-4">
                2027 Wedding Dates Month by Month
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {rows.map(({ month, dates }) => (
                  <div key={month.slug} className="rounded-lg border border-gray-200 bg-white p-4">
                    <h3 className="text-lg font-semibold text-main-dark">
                      {month.name} 2027
                    </h3>
                    <p className="mt-0.5 text-sm text-gray-500">
                      {dates.length ? `${dates.length} dates` : "No dates"}
                    </p>
                    <p className="mt-2 text-sm text-gray-700">{month.summary}</p>
                    <p className="mt-3 text-sm">
                      <TextLink href={month2027Path(month.slug)}>
                        {dates.length
                          ? `See ${month.name} timings`
                          : `Why ${month.name} has no dates`}
                      </TextLink>
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="weekend-dates">
              <h2 id="weekend-dates" className="text-2xl text-main-dark mb-4">
                Weekend Wedding Dates in 2027
              </h2>
              <p className="mb-4">
                {weekendCount} dates fall on a Saturday or Sunday. These suit
                working guests best and are usually booked first.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                {openMonths.map(({ month, dates }) => {
                  const weekend = dates.filter((d) => isWeekend(d.date));
                  if (!weekend.length) return null;
                  return (
                    <li key={month.slug}>
                      <strong>{month.name}:</strong>{" "}
                      {weekend
                        .map((d) => `${dayOfMonth(d.date)} (${weekday(d.date).slice(0, 3)})`)
                        .join(", ")}
                    </li>
                  );
                })}
              </ul>
            </section>

            <section aria-labelledby="periods-to-avoid">
              <h2 id="periods-to-avoid" className="text-2xl text-main-dark mb-4">
                When Weddings Pause in 2027
              </h2>
              <figure className="mb-6">
                <Image
                  src={SUPPORTING_IMAGE}
                  alt="Decorative calendar wheel with a kalash, marigolds and diyas"
                  width={1200}
                  height={630}
                  sizes="(min-width: 768px) 760px, 100vw"
                  className="w-full h-auto rounded-lg"
                />
              </figure>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong>Until 14 January:</strong> Kharmas, while the Sun is in
                  Sagittarius. It ends with Makar Sankranti.
                </li>
                <li>
                  <strong>15 March to 14 April:</strong> the second Kharmas, while
                  the Sun is in Pisces. Holi on 22 March falls in this period.
                </li>
                <li>
                  <strong>14 July to 10 November:</strong> Chaturmas, from
                  Devshayani Ekadashi to Devuthani Ekadashi.
                </li>
                <li>
                  <strong>From 16 December:</strong> Kharmas begins again and
                  continues until Makar Sankranti in January 2028.
                </li>
              </ul>
            </section>

            <section aria-labelledby="how-to-choose">
              <h2 id="how-to-choose" className="text-2xl text-main-dark mb-4">
                How to Choose Your 2027 Wedding Date
              </h2>
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  <strong>Shortlist three dates.</strong> Pick them from at least
                  two different weeks, so one full venue does not end your plan.
                </li>
                <li>
                  <strong>Ask your pandit to match them.</strong> The final date
                  should suit the horoscopes of both the bride and the groom.
                </li>
                <li>
                  <strong>Check the timing.</strong> Some muhurats are in the
                  daytime or before sunrise, which affects your whole schedule.
                </li>
                <li>
                  <strong>Book the venue first.</strong> Then confirm the caterer,
                  photographer and decorator for the same date.
                </li>
              </ol>
              <p className="mt-6">
                Marrying sooner? See the{" "}
                <TextLink href={`${MUHURAT_BASE_PATH}/2026`}>2026 wedding dates</TextLink>{" "}
                or read our{" "}
                <TextLink href={MUHURAT_BASE_PATH}>guide to how Vivah Muhurat works</TextLink>.
              </p>
            </section>

            <FaqSection id="wedding-dates-2027-faq" faqs={faqs} />
            <MuhuratDisclaimer />
          </div>
        </MuhuratArticleShell>
      </article>
    </>
  );
}
