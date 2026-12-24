import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Weddin Planner",
  description:
    "Weddin Planner privacy policy. Learn how we collect, use, and protect your information when you plan your wedding with us.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    title: "Introduction",
    content: `Welcome to WeddinPlanner (“we”, “our”, or “us”). We are committed to protecting your privacy and personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services to plan your wedding. By using WeddinPlanner, you agree to the practices described in this policy.`,
  },
  {
    title: "Information We Collect",
    content: `We may collect information that you provide directly, such as when you create an account, submit enquiries to vendors or venues, subscribe to our blog or newsletters, or contact us. This may include your name, email address, phone number, wedding date, location, preferences, and any messages you send. We also collect information automatically when you use our site, such as your IP address, device type, browser, and how you navigate our pages.`,
  },
  {
    title: "How We Use Your Information",
    content: `We use the information we collect to deliver and improve our services, personalise your experience (e.g. showing relevant vendors and content), process your enquiries and bookings, send you updates and marketing (where you have agreed), analyse site usage, and comply with legal obligations. We do not sell your personal data to third parties for their marketing.`,
  },
  {
    title: "Cookies and Similar Technologies",
    content: `We use cookies and similar technologies to remember your preferences, keep you signed in, understand how you use our site, and show you relevant content and ads. You can control cookies through your browser settings. Disabling certain cookies may affect how the site works.`,
  },
  {
    title: "Sharing of Information",
    content: `We may share your information with wedding vendors and venues when you send them an enquiry through our platform, so they can respond to you. We may also share data with service providers who help us run our website (e.g. hosting, analytics, email). We require these parties to protect your data and use it only for the purposes we specify. We may disclose information if required by law or to protect our rights and safety.`,
  },
  {
    title: "Data Security",
    content: `We take reasonable technical and organisational measures to protect your personal data against unauthorised access, loss, or misuse. No method of transmission over the internet is completely secure; we encourage you to use strong passwords and keep your account details private.`,
  },
  {
    title: "Your Rights",
    content: `Depending on your location, you may have the right to access, correct, or delete your personal data, object to or restrict certain processing, and data portability. You can also opt out of marketing emails at any time. To exercise these rights or ask questions about your data, please contact us using the details below.`,
  },
  {
    title: "Data Retention",
    content: `We retain your information for as long as your account is active or as needed to provide you services, and for a reasonable period thereafter to comply with legal and business requirements. You may request deletion of your data subject to applicable law.`,
  },
  {
    title: "Children’s Privacy",
    content: `Our services are not directed at individuals under the age of 16. We do not knowingly collect personal data from children. If you believe we have collected such data, please contact us and we will take steps to delete it.`,
  },
  {
    title: "Changes to This Policy",
    content: `We may update this Privacy Policy from time to time. We will post the revised policy on this page and update the “Last updated” date. Continued use of WeddinPlanner after changes constitutes acceptance of the updated policy. We encourage you to review this page periodically.`,
  },
  {
    title: "Contact Us",
    content: `If you have questions about this Privacy Policy or your personal data, please contact us at: WeddinPlanner, RKS Building, Beur More, Anishabad,\nPatna, Bihar - 800002, or by email at privacy@weddinplanner.com. We will respond to your request in accordance with applicable law.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-main-lighter">
      <div className="mx-auto max-w-[1300px] px-4 py-8 md:py-12 pb-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-600">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li>
              <Link href="/" className="hover:text-main-dark hover:underline">
                Home
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-700" aria-current="page">
              Privacy Policy
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <h1 className="font-serif text-4xl font-normal text-main-dark md:text-5xl">
            Privacy Policy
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
