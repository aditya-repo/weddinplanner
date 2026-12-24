import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us | Weddin Planner",
  description:
    "Get in touch with Weddin Planner. Reach out for wedding planning support, vendor enquiries, or general questions. We're here to help plan your big day.",
  alternates: { canonical: "/contact-us" },
};

const contactDetails = [
  {
    label: "Registered Office",
    value: "RKS Building, Beur More, Anishabad, Patna, Bihar - 800002",
  },
  {
    label: "Email",
    value: "support@weddinplanner.com",
    href: "mailto:support@weddinplanner.com",
  },
];

export default function ContactUsPage() {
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
              Contact Us
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <h1 className="font-serif text-4xl font-normal text-main-dark md:text-5xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-gray-600">
            Have a question or want to get in touch? We’d love to hear from you.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Contact details */}
          <div className="font-serif">
            <h2 className="font-serif text-2xl font-semibold text-main-dark mb-6">
              Get in Touch
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Whether you’re planning your wedding, a vendor interested in listing with us, or
              have a general enquiry—reach out and we’ll get back to you as soon as we can.
            </p>
            <ul className="space-y-4">
              {contactDetails.map((item) => (
                <li key={item.label}>
                  <span className="block font-semibold text-main-dark text-sm uppercase tracking-wide mb-1">
                    {item.label}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-gray-700 hover:text-main-dark hover:underline"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-gray-700">{item.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact form */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-semibold text-main-dark mb-6">
              Send a Message
            </h2>
            <ContactForm />
          </div>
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
