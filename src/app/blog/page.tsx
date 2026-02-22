import Link from "next/link";
import Image from "next/image";

const SITE_API_BASE =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3030";

export const dynamic = "force-dynamic";
export const revalidate = 3600; // Revalidate every hour

export default async function BlogPage() {
  try {
    const response = await fetch(
      `${SITE_API_BASE}/api/articles?published=true&seo=true`,
      {
        next: {
          revalidate: 3600,
          tags: ["blog-articles"],
        },
      },
    );

    if (!response.ok) {
      console.error(
        `API response not ok: ${response.status} ${response.statusText}`,
      );
      return (
        <div className="md:mx-auto ml-0 mt-5 max-w-[1300px] px-4 py-4 pb-16">
          <h1 className="text-4xl font-serif font-normal mb-8 text-main-dark">
            Wedding Blogs
          </h1>
          <div className="text-gray-600">
            Failed to load articles. Please try again later.
          </div>
        </div>
      );
    }

    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      console.error("API response is not JSON. Content-Type:", contentType);
      return (
        <div className="md:mx-auto ml-0 mt-5 max-w-[1300px] px-4 py-4 pb-16">
          <h1 className="text-4xl font-serif font-normal mb-8 text-main-dark">
            Wedding Blogs
          </h1>
          <div className="text-gray-600">
            Invalid response from API. Please try again later.
          </div>
        </div>
      );
    }

    const data = await response.json();
    const articles = data.articles || [];

    return (
      <div className="md:mx-auto ml-0 mt-5 max-w-[1300px] px-4 py-4 pb-16">
        <h1 className="text-4xl font-serif font-normal mb-8 text-main-dark">
          Wedding Blogs And Articles
        </h1>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main content: two full-width blog cards per row */}
          <div className="flex-1 min-w-0">
            {articles.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600">No articles available yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {articles.map(
                  (item: {
                    article: {
                      id: string;
                      slug: string;
                      title: string;
                      description: string;
                      coverImage?: string;
                      coverImageAlt?: string;
                      createdAt: string;
                      readingTime?: number;
                      author?: { name?: string };
                      excerpt?: string;
                    };
                  }) => {
                    const article = item.article;
                    return (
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
                            <h2 className="text-2xl font-normal text-gray-800 leading-tight hover:text-pink-600 transition-colors mb-1">
                              {article.title}
                            </h2>
                          </Link>
                          <div className="flex items-center gap-3 text-sm text-gray-500">
                            {article.author?.name && (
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
                                },
                              )}
                            </time>
                            {article.readingTime && (
                              <>
                                <span>•</span>
                                <span>{article.readingTime} min read</span>
                              </>
                            )}
                          </div>
                          <p className="text-gray-600 leading-relaxed line-clamp-3">
                            {article.excerpt || article.description}
                          </p>
                        </div>
                      </article>
                    );
                  },
                )}
              </div>
            )}
          </div>
          {/* Right sidebar promo */}
          <aside className="hidden lg:block lg:w-72 shrink-0">
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-5 shadow-sm">
              <h3 className="font-semibold text-main-dark mb-2">
                Plan your wedding
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Get started with WeddinPlanner and bring your big day to life.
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
    );
  } catch (error) {
    console.error("Error fetching articles:", error);
    return (
      <div className="md:mx-auto ml-0 mt-5 max-w-[1300px] px-4 py-4 pb-16">
        <h1 className="text-4xl font-serif font-normal mb-8 text-main-dark">
          Wedding Blogs
        </h1>
        <div className="text-gray-600">
          Error loading articles. Please try again later.
        </div>
      </div>
    );
  }
}
