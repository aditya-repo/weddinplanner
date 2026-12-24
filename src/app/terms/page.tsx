import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | Weddin Planner",
  description:
    "Terms and conditions for using Weddin Planner. Read about your rights, obligations, and our policies when you use our wedding planning services.",
  alternates: { canonical: "/terms" },
};

const sections = [
  {
    title: "Acceptance of Terms",
    content: `By accessing or using WeddinPlanner (“we”, “our”, or “us”), you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our website or services. We reserve the right to update these terms at any time; continued use after changes constitutes acceptance of the revised terms.`,
  },
  {
    title: "Use of Our Services",
    content: `WeddinPlanner provides a platform to discover wedding vendors, venues, and inspiration, and to submit enquiries to third-party vendors and venues. You agree to use our services only for lawful purposes and in accordance with these terms. You must not misuse the site (e.g. by posting false information, harassing vendors, or attempting to gain unauthorised access). We may suspend or terminate your access if we believe you have breached these terms.`,
  },
  {
    title: "Account and Enquiries",
    content: `When you create an account or submit an enquiry through WeddinPlanner, you agree to provide accurate and complete information. You are responsible for keeping your account credentials secure. Enquiries sent through our platform may be shared with the relevant vendors or venues so they can respond to you. We do not guarantee that vendors will respond, or that any booking or contract is formed between you and a vendor—such arrangements are solely between you and the vendor.`,
  },
  {
    title: "Third-Party Vendors and Listings",
    content: `WeddinPlanner acts as an intermediary. We do not own, operate, or endorse the vendors or venues listed on our site. Listings, reviews, and content may be provided by third parties. We do not guarantee the accuracy, quality, or legality of any listing or vendor. Any transaction, booking, or dispute between you and a vendor is your responsibility. We encourage you to verify details and terms directly with vendors before making any commitment.`,
  },
  {
    title: "Intellectual Property",
    content: `The content, design, logos, and materials on WeddinPlanner (other than user-generated or third-party content) are owned by us or our licensors. You may not copy, modify, distribute, or use our content for commercial purposes without our prior written consent. You may view and share links for personal, non-commercial use.`,
  },
  {
    title: "User Content",
    content: `If you submit content (e.g. reviews, photos, or comments) to WeddinPlanner, you grant us a non-exclusive, royalty-free licence to use, display, and distribute that content in connection with our services. You represent that you have the right to submit such content and that it does not infringe any third-party rights or violate any law. We may remove content that we consider inappropriate or in breach of these terms.`,
  },
  {
    title: "Disclaimer of Warranties",
    content: `Our website and services are provided “as is” and “as available”. We do not warrant that the site will be uninterrupted, error-free, or free of harmful components. We disclaim all warranties, express or implied, to the fullest extent permitted by law. Your use of WeddinPlanner is at your own risk.`,
  },
  {
    title: "Limitation of Liability",
    content: `To the maximum extent permitted by law, WeddinPlanner and its affiliates, officers, and employees shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, data, or goodwill, arising from your use of our services or your dealings with vendors. Our total liability for any claim arising out of or related to these terms or the use of our services shall not exceed the amount you have paid to us (if any) in the twelve months preceding the claim, or one hundred units of your local currency, whichever is greater.`,
  },
  {
    title: "Indemnification",
    content: `You agree to indemnify and hold harmless WeddinPlanner and its affiliates, officers, and employees from any claims, damages, losses, or expenses (including reasonable legal fees) arising from your use of our services, your breach of these terms, or your violation of any law or third-party rights.`,
  },
  {
    title: "Governing Law and Disputes",
    content: `These terms shall be governed by the laws of [Your jurisdiction], without regard to conflict of law principles. Any dispute arising out of or relating to these terms or our services shall be subject to the exclusive jurisdiction of the courts of [Your jurisdiction].`,
  },
  {
    title: "Severability",
    content: `If any provision of these terms is held to be invalid or unenforceable, the remaining provisions shall continue in full force and effect.`,
  },
  {
    title: "Contact Us",
    content: `If you have questions about these Terms and Conditions, please contact us at: WeddinPlanner, RKS Building, Beur More, Anishabad,\nPatna, Bihar - 800002, or by email at legal@weddinplanner.com. We will respond to your request as soon as practicable.`,
  },
];

export default function TermsPage() {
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
              Terms & Conditions
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <h1 className="font-serif text-4xl font-normal text-main-dark md:text-5xl">
            Terms & Conditions
          </h1>
          <p className="mt-3 text-gray-600">
            Last updated: {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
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
