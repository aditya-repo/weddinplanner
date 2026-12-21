import type { Metadata } from "next";
import Link from "next/link";

/** Placeholder topic pages: kept out of search until they have content. */
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export const revalidate = 300;
/**
 * Shopping guide topic placeholders.
 * An empty list turns on caching (ISR): each page is rendered on its first
 * visit, then served from cache and refreshed in the background.
 */
export function generateStaticParams() {
  return [];
}

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ShoppingGuideCategoryPage({ params }: Props) {
  const { slug } = await params;
  const title = slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

  return (
    <div className="min-h-screen bg-main-lighter flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center">
        <div className="mb-6">
          <span className="inline-block rounded-full bg-main-light px-4 py-1.5 text-sm font-medium text-main-dark">
            Coming Soon
          </span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-normal text-main-dark mb-4">
          {title}
        </h1>
        <p className="text-gray-600 mb-8">
          This shopping category is on its way. Explore other categories from
          the Shopping Guide menu.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/shopping-guide"
            className="inline-block rounded-md bg-main-dark px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 transition"
          >
            Shopping Guide Home
          </Link>
          <Link
            href="/"
            className="inline-block rounded-md border border-gray-400 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
