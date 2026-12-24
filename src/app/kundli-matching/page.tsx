import type { Metadata } from "next";
import { gunas, scoreBands } from "@/lib/kundli/gunas";
import { KUNDLI_MATCHING_PATH, MUHURAT_BASE_PATH, WEDDING_DATE_FINDER_PATH } from "@/lib/muhurat-links";
import { getStaticSiteUrl } from "@/lib/site-config";
import KundliMatchingTool from "@/ui/kundli/kundli-matching-tool";
import MuhuratBreadcrumb from "@/ui/muhurat/muhurat-breadcrumb";
import { MuhuratArticleShell } from "@/ui/muhurat/muhurat-article-sidebar";
import { breadcrumbSchema, FaqSection, faqSchema, JsonLd, TextLink } from "@/ui/muhurat/muhurat-2027-parts";

const TITLE = "Free Kundli Matching by Date of Birth | Gun Milan";
const DESCRIPTION =
  "Match kundli for marriage online, free. Get your Gun Milan score out of 36, all 8 gunas explained in Hindi and English, and a Mangal Dosha check.";
const SITE_URL = getStaticSiteUrl();
const URL = `${SITE_URL}${KUNDLI_MATCHING_PATH}`;
const IMAGE = {
  url: `${SITE_URL}/muhurat/muhurat-nov-other.webp`,
  alt: "Two Nakshatra constellations joined together, as in kundli matching",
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
    question: "How many gunas should match for marriage?",
    answer:
      "Traditionally at least 18 of the 36 gunas should match. A score of 25 or more is considered very good. Many families also ask a pandit to study both full charts, whatever the score.",
  },
  {
    question: "Can I match kundli without the birth time?",
    answer:
      "Yes. Tick “I don't know the time” and you will see the lowest and highest score possible for that day. Mangal Dosha is not checked for that person, because it depends on the birth time.",
  },
  {
    question: "Can I match kundli by name only?",
    answer:
      "Not with this tool. It uses the Moon's position at birth, which needs a date, time and place. Name matching only works when the name was chosen from the birth star.",
  },
  {
    question: "What is Nadi Dosha?",
    answer:
      "Nadi Dosha means both partners have the same Nadi, so this guna scores 0 out of 8. Some traditional exceptions cancel it, for example when both share a Moon sign but have different birth stars.",
  },
  {
    question: "Why is my score different on another website?",
    answer:
      "Websites can use different rules for Nadi, Bhakoot and Mangal Dosha exceptions, and a small difference in birth time can change the birth star. This tool uses the Lahiri ayanamsa, which is widely used in India.",
  },
  {
    question: "Are my birth details saved?",
    answer:
      "No. The match is worked out on your own phone or computer. Birth details are not sent to us or saved. Sharing the score sends only the score. The PDF report does include the birth details, so share it only with people you trust.",
  },
];

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Kundli Matching (Gun Milan)",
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

const TH = "px-4 py-3 font-semibold";
const H2 = "text-2xl text-main-dark mb-4";

export default function KundliMatchingPage() {
  return (
    <>
      <JsonLd data={appSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: `${SITE_URL}/` }, { name: "Kundli Matching", url: URL }])} />
      <JsonLd data={faqSchema(faqs)} />

      <div className="min-h-screen bg-main-lighter">
        <MuhuratArticleShell currentPath={KUNDLI_MATCHING_PATH}>
          <MuhuratBreadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Kundli Matching" }]} />
          <header className="mb-6">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-normal text-main-dark leading-tight">
              Kundli Matching (Gun Milan) for Marriage
            </h1>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              Enter both birth details to get your score out of 36, see how each of the 8 gunas matched, and check for
              Mangal Dosha. You can read the result in English or Hindi.
            </p>
          </header>

          <KundliMatchingTool pageUrl={`https://weddinplanner.com${KUNDLI_MATCHING_PATH}`} />

          <div className="article-content mt-12 space-y-10">
            <section aria-labelledby="how-it-works">
              <h2 id="how-it-works" className={H2}>What Is Gun Milan?</h2>
              <p>
                Gun Milan, also called Ashtakoot Milan, compares the Moon&apos;s position in two birth charts. Each of the 8
                gunas carries a set number of points, from 1 for Varna to 8 for Nadi, and together they add up to 36.
              </p>
              <div className="mt-6 overflow-x-auto rounded-lg border border-gray-200 bg-white">
                <table className="!table w-full text-left text-sm">
                  <thead className="bg-main-light text-main-dark">
                    <tr>
                      <th scope="col" className={TH}>Guna</th>
                      <th scope="col" className={TH}>Points</th>
                      <th scope="col" className={TH}>What it looks at</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gunas.map((g) => (
                      <tr key={g.name.en} className="border-t border-gray-200 align-top text-gray-700">
                        <td className="px-4 py-3 font-medium text-main-dark">
                          {g.name.en} <span lang="hi" className="block text-gray-500">{g.name.hi}</span>
                        </td>
                        <td className="px-4 py-3">{g.max}</td>
                        <td className="px-4 py-3">{g.about.en}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section aria-labelledby="score-meaning">
              <h2 id="score-meaning" className={H2}>What Your Score Means</h2>
              <ul className="list-disc space-y-2 pl-6">
                {scoreBands.map((b) => (
                  <li key={b.range}>
                    <strong>{b.range}: {b.label.en}.</strong> {b.detail.en}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="mangal-dosha">
              <h2 id="mangal-dosha" className={H2}>How Mangal Dosha Is Checked</h2>
              <p>
                Mangal Dosha is looked at when Mars sits in the 1st, 2nd, 4th, 7th, 8th or 12th house. This tool counts from
                the Lagna, the Moon and Venus. Counting from the Lagna is treated as stronger; from the Moon or Venus alone, it
                is shown as mild. It is shown as cancelled when Mars is in Aries, Scorpio or Capricorn.
              </p>
              <p className="mt-4">
                Many charts show at least a mild result, so it is not a reason to worry on its own. When both partners have it,
                many traditions consider it balanced.
              </p>
            </section>

            <section aria-labelledby="next-step">
              <h2 id="next-step" className={H2}>Matched? Choose Your Wedding Date</h2>
              <p>
                Use the <TextLink href={WEDDING_DATE_FINDER_PATH}>Wedding Date Finder</TextLink> to see which 2027 dates suit
                you both, or browse all the <TextLink href={`${MUHURAT_BASE_PATH}/2027`}>2027 Vivah Muhurat dates</TextLink>. Then
                share the news with a <TextLink href="/e-invites">digital wedding invitation video</TextLink>.
              </p>
            </section>

            <FaqSection id="kundli-matching-faq" faqs={faqs} />

            <footer className="article-note border-t border-gray-200 pt-6">
              <p>
                <strong>Please note:</strong> Kundli matching is a matter of faith and tradition. The result is a general guide,
                not a prediction or professional advice. Rules vary by region and community, so please confirm with your family
                pandit.
              </p>
            </footer>
          </div>
        </MuhuratArticleShell>
      </div>
    </>
  );
}
