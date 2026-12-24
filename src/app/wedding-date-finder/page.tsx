import type { Metadata } from "next";
import { KUNDLI_MATCHING_PATH, MUHURAT_BASE_PATH, WEDDING_DATE_FINDER_PATH } from "@/lib/muhurat-links";
import { getStaticSiteUrl } from "@/lib/site-config";
import KundliMatchingTool from "@/ui/kundli/kundli-matching-tool";
import MuhuratBreadcrumb from "@/ui/muhurat/muhurat-breadcrumb";
import { MuhuratArticleShell } from "@/ui/muhurat/muhurat-article-sidebar";
import { breadcrumbSchema, FaqSection, faqSchema, JsonLd, TextLink } from "@/ui/muhurat/muhurat-2027-parts";

const TITLE = "Wedding Date Finder 2027 by Date of Birth | Free";
const DESCRIPTION =
  "Find the 2027 marriage dates that suit you both. Enter two birth details to rank every Vivah Muhurat by birth star and Moon sign. Free, in Hindi and English.";
const SITE_URL = getStaticSiteUrl();
const URL = `${SITE_URL}${WEDDING_DATE_FINDER_PATH}`;
const IMAGE = {
  url: `${SITE_URL}/muhurat/muhurat-calendar-1.webp`,
  alt: "Hindu Panchang calendar with marigolds, diyas and kumkum",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: "index, follow",
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: "website", siteName: "Weddin Planner", images: [IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE.url] },
};

const faqs = [
  {
    question: "How is a wedding date chosen by date of birth?",
    answer:
      "The date of birth gives each person's birth star and Moon sign. A date is favourable when the day's star and the Moon's position suit both people. These checks are called Tara Bala and Chandra Bala.",
  },
  {
    question: "What if no date passes all four checks?",
    answer:
      "This is common, and about half of all birth star pairs have no such date in 2027. The finder then shows dates that pass three checks, and your pandit can advise on the remaining one.",
  },
  {
    question: "Can I use it without the birth time?",
    answer:
      "Yes. Tick “I don't know the time”. A check is then ticked only if it holds for the whole birth day, so you may see fewer dates.",
  },
  {
    question: "Is this date final?",
    answer:
      "No. Use it as a shortlist. A pandit also checks the wedding Lagna, the positions of Jupiter and the Sun, and your family's own customs before fixing the date and time.",
  },
  {
    question: "Are my birth details saved?",
    answer:
      "No. The dates are worked out on your own phone or computer. Birth details are not sent to us or saved, and sharing sends only the dates.",
  },
];

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Wedding Date Finder 2027",
  url: URL,
  description: DESCRIPTION,
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  inLanguage: ["en-IN", "hi-IN"],
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
  publisher: { "@type": "Organization", name: "Weddin Planner", url: SITE_URL },
};

const H2 = "text-2xl text-main-dark mb-4";

export default function WeddingDateFinderPage() {
  return (
    <>
      <JsonLd data={appSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: `${SITE_URL}/` }, { name: "Wedding Date Finder", url: URL }])} />
      <JsonLd data={faqSchema(faqs)} />

      <div className="min-h-screen bg-main-lighter">
        <MuhuratArticleShell currentPath={WEDDING_DATE_FINDER_PATH}>
          <MuhuratBreadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Wedding Date Finder" }]} />
          <header className="mb-6">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-normal text-main-dark leading-tight">
              Wedding Date Finder 2027 by Date of Birth
            </h1>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              Enter both birth details to see which 2027 Vivah Muhurat dates suit you as a couple, with the best time on each
              day.
            </p>
          </header>

          <KundliMatchingTool mode="dates" pageUrl={`https://weddinplanner.com${WEDDING_DATE_FINDER_PATH}`} />

          <div className="article-content mt-12 space-y-10">
            <section aria-labelledby="how-dates-are-ranked">
              <h2 id="how-dates-are-ranked" className={H2}>How Your Dates Are Ranked</h2>
              <p>
                The finder starts from our <TextLink href={`${MUHURAT_BASE_PATH}/2027`}>2027 Vivah Muhurat calendar</TextLink>,
                leaves out muhurats shorter than an hour, and checks two things for each of you.
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>
                  <strong>Birth star (Tara Bala):</strong> counts from your birth star to the star of the day. The 2nd, 4th,
                  6th, 8th and 9th Taras are favourable.
                </li>
                <li>
                  <strong>Moon&apos;s position (Chandra Bala):</strong> counts from your Moon sign to the Moon&apos;s sign that
                  day. The 1st, 3rd, 6th, 7th, 10th and 11th are favourable.
                </li>
              </ul>
              <p className="mt-4">
                That makes four checks per date. Dates that pass all four are listed as best, and those that pass three as good.
              </p>
            </section>

            <section aria-labelledby="before-you-book">
              <h2 id="before-you-book" className={H2}>Before You Book</h2>
              <ol className="list-decimal space-y-2 pl-6">
                <li>Pick two or three dates from your list, so one full venue does not end your plan.</li>
                <li>
                  Check your <TextLink href={KUNDLI_MATCHING_PATH}>Kundli match score</TextLink> if you have not already.
                </li>
                <li>Ask your family pandit to confirm the date and the exact time for your city.</li>
                <li>
                  Book the venue, then share the date with a{" "}
                  <TextLink href="/e-invites">digital wedding invitation video</TextLink>.
                </li>
              </ol>
            </section>

            <FaqSection id="wedding-date-finder-faq" faqs={faqs} />

            <footer className="article-note border-t border-gray-200 pt-6">
              <p>
                <strong>Please note:</strong> Choosing a muhurat is a matter of faith and tradition. The result is a general
                guide, not a prediction or professional advice. Rules vary by region and community.
              </p>
            </footer>
          </div>
        </MuhuratArticleShell>
      </div>
    </>
  );
}
