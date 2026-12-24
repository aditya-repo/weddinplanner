import type { Metadata } from "next";
import { sections } from "@/lib/biodata/content";
import { BIODATA_MAKER_PATH, KUNDLI_MATCHING_PATH, WEDDING_DATE_FINDER_PATH } from "@/lib/muhurat-links";
import { getStaticSiteUrl } from "@/lib/site-config";
import BiodataMaker from "@/ui/biodata/biodata-maker";
import MuhuratBreadcrumb from "@/ui/muhurat/muhurat-breadcrumb";
import { breadcrumbSchema, FaqSection, faqSchema, JsonLd, TextLink } from "@/ui/muhurat/muhurat-2027-parts";

const TITLE = "Marriage Biodata Maker Free | Hindi & English PDF";
const DESCRIPTION =
  "Make a marriage biodata online, free. Fill in your details in Hindi or English, choose a background and font, then download it as a PDF or image.";
const SITE_URL = getStaticSiteUrl();
const URL = `${SITE_URL}${BIODATA_MAKER_PATH}`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: "index, follow",
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: "website", siteName: "Weddin Planner" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const faqs = [
  {
    question: "Is this biodata maker free?",
    answer:
      "Yes. You can make, change and download your biodata free, without signing up. The page carries a small weddinplanner.com line at the bottom.",
  },
  {
    question: "Can I make a marriage biodata in Hindi?",
    answer:
      "Yes. Choose हिन्दी and all the headings change to Hindi. Your own details are not translated, so type them in Hindi with your phone's Hindi keyboard.",
  },
  {
    question: "Are my details or photo saved on your website?",
    answer:
      "No. The biodata is made on your own phone or computer, and your details and photo are not sent to us. The text you type is kept in this browser tab so that a refresh does not lose it, and it goes when you close the tab.",
  },
  {
    question: "Can I add a photo?",
    answer: "Yes, the photo is optional. It is printed at the top right of the page. If you leave it out, the text uses the full width.",
  },
  {
    question: "Can I add details that are not in the form?",
    answer: "Yes. Every section has an “Add another detail” link, where you write your own heading and detail. Anything you leave empty is not printed.",
  },
];

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Marriage Biodata Maker",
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

export default function MarriageBiodataMakerPage() {
  return (
    <>
      <JsonLd data={appSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: `${SITE_URL}/` }, { name: "Marriage Biodata Maker", url: URL }])} />
      <JsonLd data={faqSchema(faqs)} />

      <div className="min-h-screen bg-main-lighter">
        <div className="mx-auto max-w-[1160px] px-4 py-8">
          <MuhuratBreadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Marriage Biodata Maker" }]} />
          <header className="mb-6 max-w-3xl">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-normal text-main-dark leading-tight">Marriage Biodata Maker</h1>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              Fill in your details in English or Hindi, choose a background and font, and download a one-page biodata as a
              PDF or image. It is free, with no sign-up.
            </p>
          </header>

          <BiodataMaker />

          <div className="article-content mt-12 max-w-3xl space-y-10">
            <section aria-labelledby="how-to-make">
              <h2 id="how-to-make" className={H2}>How to Make a Marriage Biodata</h2>
              <ol className="list-decimal space-y-2 pl-6">
                <li>Choose English or Hindi for the headings.</li>
                <li>Fill in only the details you want to share. Empty ones are left out.</li>
                <li>Add a clear photo of the face, if your family would like one.</li>
                <li>Pick a background and a font, and check the preview.</li>
                <li>Download the PDF for printing, or the image for WhatsApp.</li>
              </ol>
            </section>

            <section aria-labelledby="biodata-format">
              <h2 id="biodata-format" className={H2}>Marriage Biodata Format in English and Hindi</h2>
              <p>A biodata usually has these four parts. Use the ones that suit your family.</p>
              <div className="mt-6 overflow-x-auto rounded-lg border border-gray-200 bg-white">
                <table className="!table w-full text-left text-sm">
                  <thead className="bg-main-light text-main-dark">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Section</th>
                      <th scope="col" className="px-4 py-3 font-semibold">English</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Hindi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sections.map((s) => (
                      <tr key={s.id} className="border-t border-gray-200 align-top text-gray-700">
                        <td className="px-4 py-3 font-medium text-main-dark">{s.title.en}</td>
                        <td className="px-4 py-3">{s.fields.map((f) => f.label.en).join(", ")}</td>
                        <td lang="hi" className="px-4 py-3">{s.fields.map((f) => f.label.hi).join(", ")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section aria-labelledby="biodata-tips">
              <h2 id="biodata-tips" className={H2}>Tips for a Good Biodata</h2>
              <ul className="list-disc space-y-2 pl-6">
                <li><strong>Keep it to one page.</strong> Families often read it on a phone, so short lines work best.</li>
                <li><strong>Be accurate.</strong> Check the birth date, time and place, as they are used for kundli matching.</li>
                <li><strong>Protect your privacy.</strong> A biodata gets forwarded. Consider giving a parent&apos;s number and only the city, not your full address or income.</li>
                <li><strong>Never include</strong> Aadhaar, PAN or bank details.</li>
              </ul>
            </section>

            <section aria-labelledby="after-biodata">
              <h2 id="after-biodata" className={H2}>Found a Match?</h2>
              <p>
                Check your gunas with free <TextLink href={KUNDLI_MATCHING_PATH}>Kundli Matching</TextLink>, choose a date with
                the <TextLink href={WEDDING_DATE_FINDER_PATH}>Wedding Date Finder</TextLink>, and invite everyone with
                a <TextLink href="/e-invites">digital wedding invitation video</TextLink>.
              </p>
            </section>

            <FaqSection id="biodata-faq" faqs={faqs} />
          </div>
        </div>
      </div>
    </>
  );
}
