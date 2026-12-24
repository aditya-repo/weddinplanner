import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Weddin Planner",
  description:
    "About Weddin Planner, an Indian wedding planning website from Patna with video invitations, shubh muhurat dates, wedding traditions and shopping guides.",
  alternates: { canonical: "/about-us" },
};

const sections = [
  {
    title: "Who We Are",
    content: `WeddinPlanner is a wedding planning platform built to simplify your journey from engagement to the big day. We bring together everything you need in one place: venues, vendors, ideas, and support—so you can plan your wedding with confidence and joy.`,
  },
  {
    title: "Our Vision",
    content: `Our vision is to provide all wedding planner–related facilities under one roof. From finding the perfect venue and trusted vendors to browsing real weddings and practical tips, we aim to be the single platform that supports every step of your wedding planning.`,
  },
  {
    title: "What We Offer",
    content: `We offer a wide range of wedding-related facilities:

• Venues – Discover and shortlist wedding venues by location, capacity, and style.
• Vendors – Connect with photographers, caterers, decorators, makeup artists, and other wedding professionals.
• Wedding Blog – Articles, guides, and inspiration to help you plan and stay inspired.
• Categories & Ideas – Browse by category—bridal wear, jewellery, decor, photography, and more—to find exactly what you need.
• Search & Discovery – Search by vendor type, city, or theme so you can compare options and make informed decisions.
• Enquiries – Send enquiries to venues and vendors directly through our platform and get responses without the hassle.`,
  },
  {
    title: "Our Commitment",
    content: `We are committed to helping couples plan their dream wedding by offering a trusted, easy-to-use platform. We work to list quality venues and vendors, keep our content helpful and up to date, and support you with clear information so you can focus on what matters most—celebrating your love.`,
  },
  {
    title: "Get in Touch",
    content: `We’d love to hear from you. Whether you’re a couple planning your wedding or a vendor interested in listing with us, reach out at our registered address: WeddinPlanner, RKS Building, Beur More, Anishabad, Patna, Bihar - 800002, or contact us through the website. Start planning your perfect day with WeddinPlanner today.`,
  },
];

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-main-lighter">
      <div className="mx-auto max-w-[1300px] px-4 py-8 md:py-12 pb-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-600">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li>
              <Link href="/" className="hover:text-main-dark hover:underline">
                Home
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-700" aria-current="page">
              About Us
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <h1 className="font-serif text-4xl font-normal text-main-dark md:text-5xl">
            About Us
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-gray-600">
            Your one-stop platform for all wedding planner–related facilities.
          </p>
        </header>

        <div className="prose prose-gray max-w-none font-serif">
          {sections.map((section, index) => (
            <section key={index} className="mb-10">
              <h2 className="font-serif text-2xl font-semibold text-main-dark mb-4">
                {section.title}
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {section.content}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-300">
          <Link
            href="/"
            className="inline-block rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
