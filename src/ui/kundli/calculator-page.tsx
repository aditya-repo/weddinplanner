import type { Metadata } from "next";
import { MANGAL_DOSHA_PATH, NAKSHATRA_CALCULATOR_PATH, RASHI_CALCULATOR_PATH } from "@/lib/muhurat-links";
import { getStaticSiteUrl } from "@/lib/site-config";
import MuhuratBreadcrumb from "@/ui/muhurat/muhurat-breadcrumb";
import { MuhuratArticleShell } from "@/ui/muhurat/muhurat-article-sidebar";
import { breadcrumbSchema, FaqSection, faqSchema, JsonLd, type Faq } from "@/ui/muhurat/muhurat-2027-parts";
import BirthCalculator, { type CalculatorMode } from "./birth-calculator";

const SITE_URL = getStaticSiteUrl();
const IMAGE = {
  url: `${SITE_URL}/muhurat/muhurat-nov-other.webp`,
  alt: "Two Nakshatra constellations joined together",
};

const PATHS: Record<CalculatorMode, string> = {
  rashi: RASHI_CALCULATOR_PATH,
  nakshatra: NAKSHATRA_CALCULATOR_PATH,
  mangal: MANGAL_DOSHA_PATH,
};

export type CalculatorInfo = { mode: CalculatorMode; name: string; title: string; description: string };

export function calculatorMetadata({ mode, title, description }: CalculatorInfo): Metadata {
  const url = `${SITE_URL}${PATHS[mode]}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: "index, follow",
    openGraph: { title, description, url, type: "website", siteName: "Weddin Planner", images: [IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [IMAGE.url] },
  };
}

type Props = {
  info: CalculatorInfo;
  heading: string;
  intro: string;
  faqs: Faq[];
  /** The article below the calculator. */
  children: React.ReactNode;
};

export default function CalculatorPage({ info, heading, intro, faqs, children }: Props) {
  const path = PATHS[info.mode];
  const url = `${SITE_URL}${path}`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: info.name,
          url,
          description: info.description,
          applicationCategory: "LifestyleApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          inLanguage: ["en-IN", "hi-IN"],
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
          publisher: { "@type": "Organization", name: "Weddin Planner", url: SITE_URL },
        }}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: `${SITE_URL}/` }, { name: info.name, url }])} />
      <JsonLd data={faqSchema(faqs)} />

      <div className="min-h-screen bg-main-lighter">
        <MuhuratArticleShell currentPath={path}>
          <MuhuratBreadcrumb crumbs={[{ label: "Home", href: "/" }, { label: info.name }]} />
          <header className="mb-6">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-normal text-main-dark leading-tight">{heading}</h1>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">{intro}</p>
          </header>

          <BirthCalculator mode={info.mode} pageUrl={`https://weddinplanner.com${path}`} />

          <div className="article-content mt-12 space-y-10">
            {children}
            <FaqSection id={`${info.mode}-faq`} faqs={faqs} />
          </div>
        </MuhuratArticleShell>
      </div>
    </>
  );
}

export function CalculatorSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="text-2xl text-main-dark mb-4">{title}</h2>
      {children}
    </section>
  );
}

/** A plain reference table that scrolls sideways on phones. */
export function ReferenceTable({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-lg border border-gray-200 bg-white">
      <table className="!table w-full text-left text-sm">
        <thead className="bg-main-light text-main-dark">
          <tr>{head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-gray-200 align-top text-gray-700">
              {row.map((cell, n) => <td key={n} className={`px-4 py-3 ${n === 0 ? "font-medium text-main-dark" : ""}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function BothScripts({ text }: { text: { en: string; hi: string } }) {
  return (
    <>
      {text.en} <span lang="hi" className="block text-gray-500">{text.hi}</span>
    </>
  );
}
