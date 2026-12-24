import type { Metadata } from "next";
import Link from "next/link";

type Props = {
  params: Promise<{ slug?: string[] }>;
};

/** Format slug segment to title, e.g. "wedding-card-designs" -> "Wedding Card Designs" */
function slugToTitle(slug: string[]): string {
  return slug
    .join("-")
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export const revalidate = 300;
/**
 * Coming-soon placeholders for every unbuilt menu link.
 * An empty list turns on caching (ISR): each page is rendered on its first
 * visit, then served from cache and refreshed in the background.
 */
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pageName = slug?.length ? slugToTitle(slug) : null;
  const title = pageName ? `${pageName} | Coming Soon | Weddin Planner` : "Coming Soon | Weddin Planner";
  const description = pageName
    ? `${pageName} is coming soon. We're working on it. Check back later.`
    : "This page is coming soon. We're working on it. Check back later.";
  return { title, description, robots: "noindex, follow" };
}

export default async function ComingSoonPage({ params }: Props) {
  const { slug } = await params;
  const pageName = slug?.length ? slugToTitle(slug) : null;

  return (
    <div className="min-h-screen bg-main-lighter flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center">
        <div className="mb-6">
          <span className="inline-block rounded-full bg-main-light px-4 py-1.5 text-sm font-medium text-main-dark">
            Coming Soon
          </span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-normal text-main-dark mb-4">
          {pageName ? (
            <>
              <span className="block text-2xl md:text-3xl text-gray-600 mb-1">{pageName}</span>
              is on its way
            </>
          ) : (
            "We're working on something great"
          )}
        </h1>
        <p className="text-gray-600 mb-8">
          {pageName
            ? `We're building the ${pageName} section. Check back soon or explore the rest of WeddinPlanner.`
            : "This page is under construction. Check back soon or explore the rest of our site."}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-block rounded-md bg-main-dark px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 transition"
          >
            Back to Home
          </Link>
          <Link
            href="/blog"
            className="inline-block rounded-md border border-gray-400 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
          >
            Visit Blog
          </Link>
        </div>
      </div>
    </div>
  );
}
