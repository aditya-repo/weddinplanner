import { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import Image from "next/image";
import Link from "next/link";

const SITE_API_BASE =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3030";

type Props = {
  params: Promise<{ slug: string }>;
};

// Generate metadata for SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  try {
    const response = await fetch(
      `${SITE_API_BASE}/api/articles/by-slug/${slug}`,
      {
        next: { revalidate: 3600, tags: [`article-${slug}`] },
      },
    );

    if (!response.ok) return { title: "Article Not Found" };

    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json"))
      return { title: "Article" };

    const { seo, openGraph, twitter } = await response.json();

    return {
      title: seo.title,
      description: seo.description,
      keywords: seo.keywords,
      alternates: {
        canonical: seo.canonicalUrl,
      },
      robots: seo.metaRobots,
      openGraph: {
        title: openGraph.title,
        description: openGraph.description,
        url: openGraph.url,
        type: "article",
        images: openGraph.image ? [{ url: openGraph.image }] : undefined,
        publishedTime: openGraph.publishedTime,
        modifiedTime: openGraph.modifiedTime,
        authors: openGraph.author ? [openGraph.author] : undefined,
        siteName: openGraph.siteName,
      },
      twitter: {
        card: twitter.card as "summary_large_image",
        title: twitter.title,
        description: twitter.description,
        images: twitter.image ? [twitter.image] : undefined,
        creator: twitter.creator,
      },
    };
  } catch {
    // API may be unavailable during build
    return { title: "Article" };
  }
}

// Avoid build-time fetch when API is unavailable (ECONNREFUSED)
export const dynamic = "force-dynamic";
export const revalidate = 3600;
export const dynamicParams = true;

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  try {
    const response = await fetch(
      `${SITE_API_BASE}/api/articles/by-slug/${slug}`,
      {
        next: {
          revalidate: 3600,
          tags: [`article-${slug}`],
        },
      },
    );

    if (!response.ok) {
      console.error(`Failed to fetch article: ${response.status}`);
      notFound();
    }

    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      console.error("API response is not JSON for article content");
      notFound();
    }

    const { article, structuredData } = await response.json();

    return (
      <>
        {/* Structured Data (JSON-LD) */}
        <Script
          id="article-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />

        <article className="md:mx-auto ml-0 mt-4 max-w-4xl px-4 py-2 pb-16 font-serif">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center space-x-2 text-sm text-gray-500">
              <li>
                <Link href="/" className="hover:text-main-dark">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/blog" className="hover:text-main-dark">
                  Blog
                </Link>
              </li>
              {article.categoryData && (
                <>
                  <li>/</li>
                  <li className="text-gray-400">{article.categoryData.name}</li>
                </>
              )}
              <li>/</li>
              <li className="min-w-0 truncate md:overflow-visible md:whitespace-normal text-gray-400" title={article.title}>
                {article.title}
              </li>
            </ol>
          </nav>

          {/* Article Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-normal mb-4 text-main-dark">
              {article.title}
            </h1>
            <p className="text-xl text-gray-600 mb-6">{article.description}</p>

            {/* Meta Info */}
            <div className="flex items-center gap-4 text-sm text-gray-500">
              {article.author?.name && <span>By {article.author.name}</span>}
              <time dateTime={article.createdAt}>
                {new Date(article.createdAt).toLocaleDateString()}
              </time>
              {article.readingTime && (
                <span>{article.readingTime} min read</span>
              )}
            </div>
          </header>

          {/* Cover Image */}
          {article.coverImage && (
            <div className="mb-8">
              <Image
                src={article.coverImage}
                alt={article.coverImageAlt || article.title}
                width={article.coverImageDimensions?.width || 1200}
                height={article.coverImageDimensions?.height || 630}
                className="w-full h-auto rounded-lg"
                priority
              />
            </div>
          )}

          {/* Article Content */}
          {article.htmlContent && (
            <div
              className="article-content"
              dangerouslySetInnerHTML={{ __html: article.htmlContent }}
            />
          )}

          {/* Related Articles */}
          {article.relatedArticleIds &&
            article.relatedArticleIds.length > 0 && (
              <section className="mt-12 pt-8 border-t border-gray-200">
                <h2 className="text-2xl font-bold mb-4 text-main-dark">
                  Related Articles
                </h2>
                <p className="text-gray-600">
                  Related articles feature coming soon.
                </p>
              </section>
            )}
        </article>
      </>
    );
  } catch (error) {
    // Only log in dev; at build time API is often unavailable (ECONNREFUSED)
    if (process.env.NODE_ENV === "development") {
      console.error("Error fetching article:", error);
    }
    notFound();
  }
}
