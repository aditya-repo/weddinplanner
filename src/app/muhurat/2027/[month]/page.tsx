import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getStaticSiteUrl } from "@/lib/site-config";
import { MUHURAT_BASE_PATH } from "@/lib/muhurat-links";
import { buildArticleJsonLd, MUHURAT_PUBLISH_DATES } from "@/lib/muhurat-article-meta";
import {
  dayOfMonth,
  formatDuration,
  getDates2027,
  getMonth2027,
  getMonthMedia,
  hasDaytimeMuhurat,
  hasEveningMuhurat,
  isShortMuhurat,
  isWeekend,
  joinList,
  month2027Path,
  months2027,
  NAKSHATRA_NOTES,
  totalMinutes,
  weekday,
  type Month2027,
} from "@/lib/muhurat-2027";
import ArticleMetaBar from "@/ui/muhurat/article-meta-bar";
import ArticleShare from "@/ui/muhurat/article-share";
import MuhuratBreadcrumb, { monthBreadcrumbs } from "@/ui/muhurat/muhurat-breadcrumb";
import { MuhuratArticleShell } from "@/ui/muhurat/muhurat-article-sidebar";
import {
  breadcrumbSchema,
  FaqSection,
  faqSchema,
  JsonLd,
  MuhuratDatesTable,
  MuhuratDisclaimer,
  TextLink,
} from "@/ui/muhurat/muhurat-2027-parts";

type Props = { params: Promise<{ month: string }> };

/** Only the twelve months exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return months2027.map((m) => ({ month: m.slug }));
}

const YEAR_PATH = `${MUHURAT_BASE_PATH}/2027`;
const META = {
  author: "Sweta Suman",
  publishedAt: MUHURAT_PUBLISH_DATES.year2027,
  modifiedAt: MUHURAT_PUBLISH_DATES.year2027,
  readingTimeMinutes: 4,
};

function describe(month: Month2027) {
  const label = `${month.name} 2027`;
  const dates = getDates2027(month.slug);
  const lower = label.toLowerCase();
  const media = getMonthMedia(month.slug);
  return {
    label,
    dates,
    media,
    path: month2027Path(month.slug),
    title: dates.length
      ? `${label} Wedding Dates: Shubh Vivah Muhurat, Timings & Nakshatra`
      : `${label} Wedding Dates: Is There Any Shubh Vivah Muhurat?`,
    metaTitle: dates.length
      ? `${label} Wedding Dates | ${dates.length} Shubh Vivah Muhurat`
      : `${label} Wedding Dates | Is There Any Vivah Muhurat?`,
    description: dates.length
      ? `${dates.length} auspicious wedding dates in ${label}: ${joinList(dates.map((d) => dayOfMonth(d.date)))}. See muhurat timings, Nakshatra and Tithi for each date.`
      : `There is no Vivah Muhurat in ${label} because of Chaturmas. See why weddings pause and the nearest wedding dates before and after.`,
    keywords: [
      `${lower} wedding dates`,
      `vivah muhurat ${lower}`,
      `shubh vivah muhurat ${lower}`,
      `marriage dates in ${lower}`,
      `shaadi muhurat ${lower}`,
      `hindu wedding dates ${lower}`,
      `auspicious marriage dates ${lower}`,
      `${lower} vivah muhurat with time`,
      `विवाह मुहूर्त ${media.hindi} 2027`,
    ],
  };
}

/** Closest month with dates, searching backwards (-1) or forwards (1). */
function nearestOpenMonth(month: Month2027, step: 1 | -1) {
  for (let i = months2027.indexOf(month) + step; months2027[i]; i += step) {
    const dates = getDates2027(months2027[i].slug);
    if (dates.length) return { month: months2027[i], dates };
  }
  return undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const month = getMonth2027((await params).month);
  if (!month) return {};
  const { metaTitle, description, keywords, path, media } = describe(month);
  const siteUrl = getStaticSiteUrl();
  const image = `${siteUrl}${media.cover.src}`;
  return {
    title: `${metaTitle} | Weddin Planner`,
    description,
    keywords,
    authors: [{ name: META.author }],
    alternates: { canonical: `${siteUrl}${path}` },
    robots: "index, follow",
    openGraph: {
      title: metaTitle,
      description,
      url: `${siteUrl}${path}`,
      type: "article",
      siteName: "Weddin Planner",
      publishedTime: META.publishedAt,
      modifiedTime: META.modifiedAt,
      authors: [META.author],
      images: [{ url: image, alt: media.cover.alt }],
    },
    twitter: { card: "summary_large_image", title: metaTitle, description, images: [image] },
  };
}

export default async function MuhuratMonth2027Page({ params }: Props) {
  const month = getMonth2027((await params).month);
  if (!month) notFound();

  const { label, dates, media, path, title, description, keywords } = describe(month);
  const siteUrl = getStaticSiteUrl();
  const url = `${siteUrl}${path}`;

  const index = months2027.indexOf(month);
  const previous = months2027[index - 1];
  const next = months2027[index + 1];
  const before = nearestOpenMonth(month, -1);
  const after = nearestOpenMonth(month, 1);

  const weekend = dates.filter((d) => isWeekend(d.date));
  const short = dates.filter(isShortMuhurat);
  const withDay = (list: typeof dates) =>
    joinList(list.map((d) => `${dayOfMonth(d.date)} (${weekday(d.date)})`));
  const dayList = (list: typeof dates) => joinList(list.map((d) => dayOfMonth(d.date)));
  const evening = dates.filter(hasEveningMuhurat);
  const daytime = dates.filter(hasDaytimeMuhurat);
  const longest = [...dates].sort((a, b) => totalMinutes(b) - totalMinutes(a)).slice(0, 3);
  const nakshatras = [...new Set(dates.flatMap((d) => d.nakshatras))].map((name) => ({
    name,
    days: dates.filter((d) => d.nakshatras.includes(name)),
  }));
  const nearest = [
    before && `${dayOfMonth(before.dates[before.dates.length - 1].date)} ${before.month.name}`,
    after && `${dayOfMonth(after.dates[0].date)} ${after.month.name}`,
  ].filter(Boolean) as string[];

  const faqs = dates.length
    ? [
        {
          question: `How many wedding dates are there in ${label}?`,
          answer: `There are ${dates.length} Vivah Muhurat dates in ${label}: ${joinList(dates.map((d) => dayOfMonth(d.date)))}.`,
        },
        {
          question: `Which ${label} wedding dates fall on a weekend?`,
          answer: weekend.length
            ? `${withDay(weekend)}.`
            : `None of the ${label} dates fall on a Saturday or Sunday.`,
        },
        {
          question: `Which ${label} date has the longest vivah muhurat?`,
          answer: `${dayOfMonth(longest[0].date)} ${month.name} 2027 (${weekday(longest[0].date)}) has the longest, at about ${formatDuration(totalMinutes(longest[0]))} for New Delhi.`,
        },
        {
          question: `Which ${label} dates suit an evening wedding?`,
          answer: evening.length
            ? `${dayList(evening)} ${month.name} have at least one hour of muhurat between 6 PM and midnight in New Delhi.`
            : `None of the ${label} dates has an hour of muhurat between 6 PM and midnight in New Delhi, so plan a daytime or early-morning ceremony.`,
        },
        {
          question: "Are these timings valid for my city?",
          answer:
            "The timings are for New Delhi. Muhurats that begin or end at sunrise change with your city's sunrise, so ask your pandit for the exact local time.",
        },
        {
          question: "Do we still need kundli matching?",
          answer:
            "Many families do both. This calendar lists generally auspicious days, while kundli matching checks whether a day suits the bride and groom personally.",
        },
      ]
    : [
        {
          question: `Is there any Vivah Muhurat in ${label}?`,
          answer: `No. ${label} falls within Chaturmas, so there is no Vivah Muhurat in the month.`,
        },
        {
          question: `What are the nearest wedding dates to ${label}?`,
          answer: `The nearest Vivah Muhurat dates are ${joinList(nearest)} 2027.`,
        },
        {
          question: `Can we still get married in ${label}?`,
          answer:
            "Yes. A civil or court marriage does not need a muhurat, and customs differ between communities. If your family follows the Panchang, speak to your pandit first.",
        },
      ];

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${siteUrl}/` },
          { name: "Muhurat & Calendar", url: `${siteUrl}${MUHURAT_BASE_PATH}` },
          { name: "2027 Wedding Dates", url: `${siteUrl}${YEAR_PATH}` },
          { name: label, url },
        ])}
      />
      <JsonLd
        data={buildArticleJsonLd({
          title,
          description,
          url,
          siteUrl,
          imageUrl: `${siteUrl}${media.cover.src}`,
          imageAlt: media.cover.alt,
          meta: META,
          keywords,
        })}
      />
      <JsonLd data={faqSchema(faqs)} />

      <article className="min-h-screen bg-main-lighter">
        <MuhuratArticleShell currentPath={path}>
          <MuhuratBreadcrumb crumbs={monthBreadcrumbs(2027, month.slug)} />

          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-normal text-main-dark leading-tight">
              {title}
            </h1>
            <div className="mt-6 mb-4">
              <Image
                src={media.cover.src}
                alt={media.cover.alt}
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
                title={title}
                url={`https://weddinplanner.com${path}`}
                description={description}
              />
            </div>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              {month.intro}
            </p>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              {dates.length ? (
                <>
                  Below you will find every shubh vivah muhurat in {label} with
                  its time, Nakshatra and Tithi, along with the best dates for
                  weekend, daytime and evening weddings.
                </>
              ) : (
                <>
                  Below you will find the reason for the pause, the nearest shubh
                  vivah muhurat before and after {label}, and how to use this
                  month for your wedding planning.
                </>
              )}
            </p>
            <p lang="hi" className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              {dates.length
                ? `${media.hindi} 2027 में विवाह के ${dates.length} शुभ मुहूर्त हैं: ${dates.map((d) => dayOfMonth(d.date)).join(", ")} ${media.hindi}।`
                : `${media.hindi} 2027 में चातुर्मास के कारण विवाह का कोई शुभ मुहूर्त नहीं है।`}
            </p>
          </header>

          <div className="article-content space-y-10">
            {dates.length > 0 ? (
              <section aria-labelledby="wedding-dates">
                <h2 id="wedding-dates" className="text-2xl text-main-dark mb-4">
                  {label} Shubh Vivah Muhurat: Dates and Timings
                </h2>
                <p className="mb-6">
                  There are <strong>{dates.length} Vivah Muhurat dates</strong> in{" "}
                  {label}.{" "}
                  {weekend.length > 0 && <>Weekend dates: {withDay(weekend)}.</>}
                </p>
                <MuhuratDatesTable monthName={month.name} dates={dates} />
                <p className="article-note mt-6 pt-2">
                  Note: A Panchang day runs from sunrise to the next sunrise, so a
                  muhurat can continue past midnight. In those cases the next
                  calendar date is shown in brackets.
                  {short.length > 0 &&
                    ` The muhurat on ${joinList(short.map((d) => dayOfMonth(d.date)))} ${month.name} lasts less than an hour, so confirm it with your pandit first.`}
                </p>
              </section>
            ) : (
              <section aria-labelledby="nearest-dates">
                <h2 id="nearest-dates" className="text-2xl text-main-dark mb-4">
                  Nearest Wedding Dates to {label}
                </h2>
                <ul className="list-disc pl-6 space-y-3">
                  {before && (
                    <li>
                      <strong>Before the break:</strong>{" "}
                      {joinList(before.dates.map((d) => dayOfMonth(d.date)))}{" "}
                      <TextLink href={month2027Path(before.month.slug)}>
                        {before.month.name} 2027
                      </TextLink>
                    </li>
                  )}
                  {after && (
                    <li>
                      <strong>After the break:</strong>{" "}
                      {joinList(after.dates.map((d) => dayOfMonth(d.date)))}{" "}
                      <TextLink href={month2027Path(after.month.slug)}>
                        {after.month.name} 2027
                      </TextLink>
                    </li>
                  )}
                </ul>
              </section>
            )}

            {dates.length > 0 && (
              <section aria-labelledby="best-dates">
                <h2 id="best-dates" className="text-2xl text-main-dark mb-4">
                  Best Marriage Dates in {label}
                </h2>
                <ul className="list-disc pl-6 space-y-3">
                  <li>
                    <strong>Longest muhurat:</strong>{" "}
                    {longest
                      .map(
                        (d) =>
                          `${dayOfMonth(d.date)} ${month.name} (${formatDuration(totalMinutes(d))})`,
                      )
                      .join(", ")}
                    . A longer muhurat gives you more room if the baraat runs late.
                  </li>
                  <li>
                    <strong>Weekend weddings:</strong>{" "}
                    {weekend.length
                      ? `${withDay(weekend)}.`
                      : "No date falls on a Saturday or Sunday this month."}
                  </li>
                  <li>
                    <strong>Evening weddings (6 PM to midnight):</strong>{" "}
                    {evening.length
                      ? `${dayList(evening)} ${month.name}.`
                      : "No date has a full hour of muhurat in this period."}
                  </li>
                  <li>
                    <strong>Daytime weddings (8 AM to 5 PM):</strong>{" "}
                    {daytime.length
                      ? `${dayList(daytime)} ${month.name}.`
                      : "No date has a full hour of muhurat in this period."}
                  </li>
                </ul>
                <p className="article-note mt-6 pt-2">
                  Evening and daytime lists include dates with at least one hour of
                  muhurat in that period, based on New Delhi timings.
                </p>
              </section>
            )}

            <section aria-labelledby="why-these-dates">
              <h2 id="why-these-dates" className="text-2xl text-main-dark mb-4">
                {month.whyTitle}
              </h2>
              <figure className="mb-6">
                <Image
                  src={media.support.src}
                  alt={media.support.alt}
                  width={1200}
                  height={630}
                  sizes="(min-width: 768px) 760px, 100vw"
                  className="w-full h-auto rounded-lg"
                />
              </figure>
              {month.why.map((text, i) => (
                <p key={text} className={i ? "mt-4" : undefined}>
                  {text}
                </p>
              ))}
            </section>

            {nakshatras.length > 0 && (
              <section aria-labelledby="nakshatras">
                <h2 id="nakshatras" className="text-2xl text-main-dark mb-4">
                  Marriage Nakshatras in {label}
                </h2>
                <p className="mb-4">
                  The Nakshatra is the star group the Moon is passing through. It
                  is one of the main things a pandit checks when fixing a vivah
                  muhurat. These are the Nakshatras behind this month&apos;s dates:
                </p>
                <ul className="list-disc pl-6 space-y-3">
                  {nakshatras.map(({ name, days }) => (
                    <li key={name}>
                      <strong>
                        {name} ({dayList(days)} {month.name}):
                      </strong>{" "}
                      {NAKSHATRA_NOTES[name]}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="planning-tips">
              <h2 id="planning-tips" className="text-2xl text-main-dark mb-4">
                {dates.length
                  ? `Planning Tips for a ${label} Wedding`
                  : `What to Do in ${label} Instead`}
              </h2>
              <ul className="list-disc pl-6 space-y-3">
                {month.tips.map((tip) => (
                  <li key={tip.lead}>
                    <strong>{tip.lead}</strong>
                    {tip.detail}
                  </li>
                ))}
              </ul>
            </section>

            <nav
              aria-label="Other 2027 months"
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gray-200 bg-white p-4 text-sm"
            >
              {previous ? (
                <TextLink href={month2027Path(previous.slug)}>← {previous.name} 2027</TextLink>
              ) : (
                <span />
              )}
              <TextLink href={YEAR_PATH}>All 2027 wedding dates</TextLink>
              {next ? (
                <TextLink href={month2027Path(next.slug)}>{next.name} 2027 →</TextLink>
              ) : (
                <span />
              )}
            </nav>

            <FaqSection id="month-faq" faqs={faqs} />
            <MuhuratDisclaimer />
          </div>
        </MuhuratArticleShell>
      </article>
    </>
  );
}
