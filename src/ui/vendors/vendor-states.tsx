import Link from "next/link";
import VendorInterest from "./vendor-interest";
import type { VendorCategory, VendorLink } from "@/lib/vendor-categories";

const panel = "rounded-xl border border-gray-200 bg-white px-5 py-8 text-center shadow-sm md:px-10 md:py-12";

export function VendorToolLinks({ links }: { links: VendorLink[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="rounded-lg border border-gray-200 bg-white p-4 text-left transition hover:border-main-dark hover:shadow"
        >
          <span className="block font-semibold text-main-dark">{link.title}</span>
          <span className="mt-1 block text-sm text-gray-600">{link.description}</span>
        </Link>
      ))}
    </div>
  );
}

/** Pre-launch: no verified vendor exists yet. All text comes from the category config. */
export function VendorEmptyState({
  content,
  links,
  category,
}: {
  content: VendorCategory["empty"];
  links: VendorLink[];
  category?: string;
}) {
  return (
    <>
      <section className={panel}>
        <span className="inline-block rounded-full bg-main-light px-4 py-1.5 text-sm font-medium text-main-dark">Coming Soon</span>
        <h2 className="mt-4 text-xl font-semibold text-gray-700 md:text-2xl">{content.heading}</h2>
        <p className="mx-auto mb-6 mt-2 max-w-xl text-gray-600">{content.body}</p>
        <VendorInterest category={category} />
        <div className="mx-auto mt-8 max-w-2xl border-t border-gray-200 pt-6 text-left">
          <h3 className="mb-3 font-semibold text-gray-700">{content.checklistTitle}</h3>
          <ul className="list-disc space-y-2 pl-5 text-gray-600 marker:text-main-dark">
            {content.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="mt-8">
        <h2 className="mb-3 text-lg font-semibold text-main-dark">Plan the rest of your wedding</h2>
        <VendorToolLinks links={links} />
      </section>
    </>
  );
}

/** Vendors exist here, but none match the search or filters. */
export function VendorNoResults({ clearHref }: { clearHref: string }) {
  return (
    <section className={panel}>
      <h2 className="text-xl font-semibold text-gray-700">No vendors match your search</h2>
      <p className="mx-auto mb-6 mt-2 max-w-xl text-gray-600">Try another city or a shorter search.</p>
      <Link href={clearHref} className="inline-block rounded-md bg-main-dark px-5 py-2.5 text-sm font-medium text-white hover:opacity-90">
        Clear filters
      </Link>
    </section>
  );
}

/** The listings could not be loaded, so nothing is said about whether vendors exist. */
export function VendorErrorState({ retryHref }: { retryHref: string }) {
  return (
    <section className={panel} role="alert">
      <h2 className="text-xl font-semibold text-gray-700">We could not load the listings</h2>
      <p className="mx-auto mb-6 mt-2 max-w-xl text-gray-600">Something went wrong on our side. Please try again in a few minutes.</p>
      {/* A plain link, so the page is loaded again from the server. */}
      <a href={retryHref} className="inline-block rounded-md bg-main-dark px-5 py-2.5 text-sm font-medium text-white hover:opacity-90">
        Try again
      </a>
    </section>
  );
}

export function VendorLoading() {
  return (
    <div className="mx-auto max-w-[1300px] px-4 pb-10 pt-5" role="status">
      <span className="sr-only">Loading vendors</span>
      <div className="h-4 w-48 animate-pulse rounded bg-gray-200" />
      <div className="mb-6 mt-5 h-8 w-72 max-w-full animate-pulse rounded bg-gray-200" />
      <div className="h-72 animate-pulse rounded-xl bg-gray-200" />
    </div>
  );
}
