import Link from "next/link";
import {
  dayOfMonth,
  formatWindow,
  isShortMuhurat,
  weekday,
} from "@/lib/muhurat-2027";
import type { MuhuratDate } from "@/lib/muhurat-2027-dates";

/** Rendered in the server HTML so crawlers see it without running scripts. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export type Faq = { question: string; answer: string };

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
});

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: item.url,
  })),
});

export function FaqSection({ id, faqs }: { id: string; faqs: Faq[] }) {
  return (
    <section aria-labelledby={id} className="border-t border-gray-200 pt-8">
      <h2 id={id} className="text-2xl text-main-dark mb-4">
        Frequently Asked Questions
      </h2>
      <div className="space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-md border border-gray-200 bg-white px-4 py-3 text-gray-800"
          >
            <summary className="cursor-pointer list-none text-base sm:text-lg font-semibold text-main-dark flex items-center justify-between">
              <span>{faq.question}</span>
              <span className="ml-3 text-gray-400 group-open:hidden">+</span>
              <span className="ml-3 text-gray-400 hidden group-open:inline">
                –
              </span>
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

const TH = "px-4 py-3 font-semibold";

export function MuhuratDatesTable({
  monthName,
  dates,
}: {
  monthName: string;
  dates: MuhuratDate[];
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
      <table className="!table w-full min-w-[640px] text-left text-sm">
        <thead className="bg-main-light text-main-dark">
          <tr>
            <th scope="col" className={TH}>Date</th>
            <th scope="col" className={TH}>Day</th>
            <th scope="col" className={TH}>Muhurat (New Delhi)</th>
            <th scope="col" className={TH}>Nakshatra</th>
            <th scope="col" className={TH}>Tithi</th>
          </tr>
        </thead>
        <tbody>
          {dates.map((row) => (
            <tr
              key={row.date}
              className="border-t border-gray-200 text-gray-700 align-top"
            >
              <td className="px-4 py-3 font-medium text-main-dark whitespace-nowrap">
                {dayOfMonth(row.date)} {monthName} 2027
              </td>
              <td className="px-4 py-3">{weekday(row.date)}</td>
              <td className="px-4 py-3">
                {row.windows.map((w) => (
                  <span key={w.start} className="block whitespace-nowrap">
                    {formatWindow(row.date, w)}
                  </span>
                ))}
                {isShortMuhurat(row) && (
                  <span className="mt-1 inline-block rounded bg-main-light px-2 py-0.5 text-xs text-main-dark">
                    Very short muhurat
                  </span>
                )}
              </td>
              <td className="px-4 py-3">{row.nakshatras.join(", ")}</td>
              <td className="px-4 py-3">{row.tithis.join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function MuhuratDisclaimer() {
  return (
    <footer className="article-note border-t border-gray-200 pt-6">
      <p>
        <strong>How these dates were prepared:</strong> Dates and times are
        calculated for New Delhi (IST) using the Lahiri ayanamsa and were
        cross-checked with a published Panchang. Days on which the sources
        disagreed are left out. Traditions vary by region and community, and
        this calendar does not consider anyone&apos;s birth chart, so please
        confirm the final date and time with your family pandit before booking.
      </p>
    </footer>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="text-main-dark font-medium hover:underline">
      {children}
    </Link>
  );
}
