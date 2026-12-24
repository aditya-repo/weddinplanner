import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cancellation Policy | Weddin Planner",
  description:
    "Weddin Planner cancellation and refund policy. Understand how cancellations work for services booked through our wedding planning platform.",
  alternates: { canonical: "/cancellation-policy" },
};

const sections = [
  {
    title: "Overview",
    content: `This Cancellation Policy explains how cancellations and refunds are handled when you use WeddinPlanner. Please read it carefully. WeddinPlanner operates as a platform connecting you with wedding vendors and venues; the actual booking and cancellation terms are often set by the vendor or venue. This policy describes our own practices and what you can generally expect.`,
  },
  {
    title: "Enquiries and Listings",
    content: `Submitting an enquiry through WeddinPlanner does not create a binding booking. It simply allows vendors or venues to contact you. No payment is taken by WeddinPlanner for enquiries. You may withdraw your interest at any time by not responding to a vendor or by informing them directly. We do not charge any fee for submitting or cancelling an enquiry.`,
  },
  {
    title: "Bookings Made Through Vendors",
    content: `When you book a service (e.g. venue, photographer, caterer) directly with a vendor—whether you found them on WeddinPlanner or not—the contract is between you and that vendor. Cancellation and refund terms are set by the vendor and may be outlined in their quote, contract, or terms. WeddinPlanner is not a party to that contract and cannot cancel or refund on the vendor’s behalf. We recommend that you always confirm cancellation and refund terms with the vendor before paying or signing.`,
  },
  {
    title: "Payments Processed by WeddinPlanner",
    content: `If in the future WeddinPlanner processes payments (e.g. booking fees or deposits) on behalf of vendors, we will display the applicable cancellation and refund rules at the time of payment. Any refund in such cases will be subject to those rules and our payment partner’s terms. Currently, we do not process payments for vendor services; all payments are made directly between you and the vendor.`,
  },
  {
    title: "WeddinPlanner Service Fees",
    content: `If we charge a fee for using our platform (e.g. premium listings or featured services), the cancellation or refund of that fee will be governed by the terms shown at the time of purchase. Generally, such fees may be non-refundable once the service has been provided or the listing period has started, unless otherwise stated or required by law.`,
  },
  {
    title: "Event or Listing Cancellations by Vendors",
    content: `Vendors may occasionally cancel or reschedule due to unforeseen circumstances. In such cases, any refund or alternative arrangement is between you and the vendor. We encourage vendors to honour their commitments and to communicate clearly with you. If you have a significant issue with a vendor you found on WeddinPlanner, you may contact us and we will endeavour to assist where possible; however, we cannot guarantee any particular outcome or refund.`,
  },
  {
    title: "Your Right to Cancel (Consumer Law)",
    content: `Depending on your location, you may have statutory rights to cancel certain types of contracts (e.g. distance selling or consumer contracts) within a cooling-off period. Those rights apply to your contract with the vendor, not with WeddinPlanner, unless we are the seller. We recommend that you check your local consumer laws and the vendor’s terms for details.`,
  },
  {
    title: "Contact Us",
    content: `If you have questions about this Cancellation Policy or need help with a cancellation or dispute, please contact us at: WeddinPlanner, RKS Building, Beur More, Anishabad,\nPatna, Bihar - 800002, or by email at support@weddinplanner.com. We will respond as soon as practicable. For disputes about a specific booking or payment, please contact the vendor first, as they are responsible for their own cancellation and refund terms.`,
  },
];

export default function CancellationPolicyPage() {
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
              Cancellation Policy
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <h1 className="font-serif text-4xl font-normal text-main-dark md:text-5xl">
            Cancellation Policy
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

        <div className="mt-12 pt-8 border-t border-gray-300 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-block rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 transition"
          >
            Back to Home
          </Link>
          <Link
            href="/terms"
            className="inline-block rounded-md border border-gray-400 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
          >
            Terms & Conditions
          </Link>
        </div>
      </div>
    </div>
  );
}
