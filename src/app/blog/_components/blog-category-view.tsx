import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import Pagination from "@/ui/reusable/pagination";
import type { CategoryPageData, CategoryPageArticle } from "@/lib/categories";

type Props = {
  data: CategoryPageData;
  slug: string;
  siteUrl: string;
};

export default function BlogCategoryView({ data, slug, siteUrl }: Props) {
  const { category, articles, pagination } = data;
  const categoryName = category.name;
  const baseUrl = siteUrl.replace(/\/$/, "");
  const coverImage =
    category.coverImage ||
    "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80";

  return (
    <div className="min-h-screen bg-main-lighter">
      <div className="md:mx-auto ml-0 mt-5 max-w-[1300px] px-4 py-4 pb-16 font-serif">
        <Script
          id="blog-category-collection-page"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              name: categoryName,
              description:
                category.seoDescription ||
                category.description ||
                `Browse ${categoryName} articles and guides for your wedding planning.`,
              url: `${baseUrl}/blog/${slug}`,
              isPartOf: {
                "@type": "Blog",
                name: "Weddin Planner Blog",
              },
            }),
          }}
        />

        <Script
          id="blog-category-breadcrumb"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: `${baseUrl}/`,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Blog",
                  item: `${baseUrl}/blog`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: categoryName,
                  item: `${baseUrl}/blog/${slug}`,
                },
              ],
            }),
          }}
        />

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
            <li>/</li>
            <li className="text-gray-400 whitespace-nowrap">
              {categoryName}
            </li>
          </ol>
        </nav>

        {/* Title full-width */}
        <div className="mb-6">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">
            {categoryName}
          </h1>
          <div className="w-20 h-1 bg-pink-500"></div>
        </div>

        {/* Hero image opposite description */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Image: on small screens on top, on desktop on the right */}
          <div className="relative w-full h-[280px] md:h-[340px] order-first md:order-last md:col-span-7">
            <Image
              src={coverImage}
              alt={category.coverImageAlt || categoryName}
              fill
              className="object-cover rounded-lg"
              priority
              sizes="(max-width: 768px) 100vw, 58vw"
            />
          </div>

          {/* Description column opposite hero image */}
          <div className="md:col-span-5">
            {category.description && (
              <p className="text-gray-700 text-lg leading-relaxed">
                {category.description}
              </p>
            )}
          </div>
        </div>

        {articles.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-serif text-gray-800 mb-8">
              Latest {categoryName} Articles
            </h2>
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1 min-w-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {articles.map((article: CategoryPageArticle) => (
                    <article
                      key={article.id}
                      className="space-y-4 font-serif mb-6"
                    >
                      <Link href={`/blog/${article.slug}`}>
                        <div className="relative w-full h-[300px] rounded-lg overflow-hidden">
                          <Image
                            src={
                              article.coverImage ||
                              "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80"
                            }
                            alt={article.coverImageAlt || article.title}
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-300"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </div>
                      </Link>
                      <div className="space-y-2 pt-5">
                        <Link href={`/blog/${article.slug}`}>
                          <h4 className="text-2xl font-normal text-gray-800 leading-tight hover:text-pink-600 transition-colors mb-1">
                            {article.title}
                          </h4>
                        </Link>
                        <div className="flex items-center gap-3 text-sm text-gray-500">
                          {article.author && (
                            <>
                              <span>BY {article.author.name}</span>
                              <span>•</span>
                            </>
                          )}
                          <time dateTime={article.createdAt}>
                            {new Date(article.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              }
                            )}
                          </time>
                          {article.readingTime > 0 && (
                            <>
                              <span>•</span>
                              <span>{article.readingTime} min read</span>
                            </>
                          )}
                        </div>
                        {(article.excerpt || article.description) && (
                          <p className="text-gray-600 leading-relaxed line-clamp-3">
                            {article.excerpt || article.description}
                          </p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>

                {pagination.totalPages > 1 && (
                  <div className="mt-16 flex justify-center">
                    <Pagination
                      currentPage={pagination.currentPage}
                      totalPages={pagination.totalPages}
                      baseUrl={`/blog/${slug}`}
                    />
                  </div>
                )}
              </div>
              <aside className="hidden lg:block lg:w-72 shrink-0">
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-5 shadow-sm">
                  <h3 className="font-semibold text-main-dark mb-2">
                    Plan your wedding
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Get started with WeddinPlanner and bring your big day to
                    life.
                  </p>
                  <Link
                    href="/"
                    className="inline-block rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition"
                  >
                    Get started
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        )}

        {articles.length === 0 && (
          <div className="mt-16 text-center py-12">
            <p className="text-gray-500 text-lg">
              No articles found in this category yet.
            </p>
            <Link
              href="/blog"
              className="text-pink-500 hover:text-pink-600 underline mt-4 inline-block"
            >
              Browse all articles
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
