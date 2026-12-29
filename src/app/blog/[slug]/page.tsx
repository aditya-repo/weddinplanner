import { Metadata } from "next";
import { notFound } from "next/navigation";
import { jsonLd } from "@/lib/invite-seo-utils";
import Image from "next/image";
import Link from "next/link";
import { getArticleBySlug, getRecommendedArticles } from "@/lib/articles";
import { getCategoryBySlug, getCategoryPageData } from "@/lib/categories";
import {
  generateCanonicalUrl,
  generateOpenGraphData,
  generateTwitterCardData,
  generateStructuredData,
} from "@/lib/seo-utils";
import { brandText, SITE_NAME } from "@/lib/brand";
import { prepareArticleHtml } from "@/lib/article-html";
import { getStaticSiteUrl } from "@/lib/site-config";
import Carousel from "@/ui/reusable/carousel";
import LatestBlog from "@/ui/main-page/latest-blog";
import BlogCategoryView from "../_components/blog-category-view";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (article?.published) {
    const siteUrl = getStaticSiteUrl();
    const seo = {
      title: brandText(article.seoTitle || article.title),
      description: brandText(
        article.seoDescription || article.excerpt || article.description
      ),
      keywords: article.keywords ?? [],
      canonicalUrl: generateCanonicalUrl(article.slug, siteUrl),
      metaRobots: article.metaRobots ?? "index, follow",
    };
    const openGraph = generateOpenGraphData(article, siteUrl);
    const twitter = generateTwitterCardData(article, siteUrl);
    return {
      title: seo.title,
      description: seo.description,
      keywords: seo.keywords,
      alternates: { canonical: seo.canonicalUrl },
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
  }

  const category = await getCategoryBySlug(slug);
  if (category) {
    const categoryName = category.name;
    const siteUrl = getStaticSiteUrl();
    const baseUrl = siteUrl.replace(/\/$/, "");
    const canonicalUrl = `${baseUrl}/blog/${slug}`;
    const title = brandText(
      category.seoTitle || `${categoryName} - Wedding Blog`
    );
    const description = brandText(
      category.seoDescription ||
        category.description ||
        `Browse ${categoryName} articles and guides for your wedding planning.`
    );
    return {
      title,
      description,
      keywords: category.metaKeywords || [categoryName, "wedding", "blog"],
      // An empty category is a thin page; it opens up with its first published post.
      robots: category.articleCount
        ? category.metaRobots || "index, follow"
        : "noindex, follow",
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: SITE_NAME,
        images:
          category.ogImage || category.coverImage
            ? [
                {
                  url: category.ogImage || category.coverImage || "",
                  alt: category.coverImageAlt || categoryName,
                },
              ]
            : undefined,
      },
    };
  }

  return { title: "Not Found" };
}

export const revalidate = 300;

/**
 * Blog posts and blog category pages (both live at /blog/<slug>).
 * An empty list turns on caching (ISR): each page is rendered on its first
 * visit, then served from cache and refreshed in the background.
 */
export function generateStaticParams() {
  return [];
}

export default async function BlogSlugPage({ params }: Props) {
  const { slug } = await params;
  const currentPage = 1;

  try {
    const article = await getArticleBySlug(slug);
    if (article?.published) {
      const siteUrl = getStaticSiteUrl();
      const baseUrl = siteUrl.replace(/\/$/, "");
      const structuredData = generateStructuredData(article, siteUrl);
      const recommendedArticles = await getRecommendedArticles(article.slug, 6);

      return (
        <>
          {/* Structured Data (JSON-LD) */}
          <script
            id="article-structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: jsonLd(structuredData),
            }}
          />

          <script
            id="article-breadcrumb"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: jsonLd({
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
                  ...(article.categoryData && article.categoryData.slug
                    ? [
                        {
                          "@type": "ListItem",
                          position: 3,
                          name: article.categoryData.name,
                          item: `${baseUrl}/blog/${article.categoryData.slug}`,
                        },
                        {
                          "@type": "ListItem",
                          position: 4,
                          name: article.title,
                          item: `${baseUrl}/blog/${article.slug}`,
                        },
                      ]
                    : [
                        {
                          "@type": "ListItem",
                          position: 3,
                          name: article.title,
                          item: `${baseUrl}/blog/${article.slug}`,
                        },
                      ]),
                ],
              }),
            }}
          />

          {article.faqs && article.faqs.length > 0 && (
            <script
              id="article-faq-schema"
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: jsonLd({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: article.faqs
                    .filter(
                      (faq) =>
                        faq &&
                        typeof faq.question === "string" &&
                        typeof faq.answer === "string" &&
                        faq.question.trim() &&
                        faq.answer.trim(),
                    )
                    .map((faq) => ({
                      "@type": "Question",
                      name: faq.question,
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: faq.answer,
                      },
                    })),
                }),
              }}
            />
          )}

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
                    <li>
                      <Link
                        href={`/blog/${article.categoryData.slug}`}
                        className="text-gray-400 whitespace-nowrap hover:text-main-dark"
                      >
                        {article.categoryData.name}
                      </Link>
                    </li>
                  </>
                )}
                <li>/</li>
                <li
                  className="min-w-0 truncate md:overflow-visible md:whitespace-normal text-gray-400"
                  title={article.title}
                >
                  {article.title}
                </li>
              </ol>
            </nav>

            {/* Article Header */}
            <header className="mb-8">
              <h1 className="text-4xl font-normal mb-4 text-main-dark">
                {article.title}
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                {article.description}
              </p>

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
                dangerouslySetInnerHTML={{
                  __html: prepareArticleHtml(
                    article.htmlContent,
                    article.faqs?.length ? "article-faq-heading" : undefined
                  ),
                }}
              />
            )}

            {/* FAQs */}
            {article.faqs && article.faqs.length > 0 && (
              <section
                aria-labelledby="article-faq-heading"
                className="mt-12 border-t border-gray-200 pt-8"
              >
                <h2
                  id="article-faq-heading"
                  className="text-2xl font-serif text-gray-800 mb-4"
                >
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {article.faqs
                    .filter(
                      (faq) =>
                        faq &&
                        typeof faq.question === "string" &&
                        typeof faq.answer === "string" &&
                        faq.question.trim() &&
                        faq.answer.trim(),
                    )
                    .map((faq, index) => (
                      <details
                        key={`${faq.question}-${index}`}
                        className="group rounded-md border border-gray-200 bg-white px-4 py-3 text-gray-800"
                      >
                        <summary className="cursor-pointer list-none text-base font-medium flex items-center justify-between">
                          <span>{faq.question}</span>
                          <span className="ml-3 text-gray-400 group-open:hidden">
                            +
                          </span>
                          <span className="ml-3 text-gray-400 hidden group-open:inline">
                            –
                          </span>
                        </summary>
                        <div className="mt-2 text-sm leading-relaxed text-gray-700">
                          {faq.answer}
                        </div>
                      </details>
                    ))}
                </div>
              </section>
            )}

            {/* Recommended Articles */}
            {recommendedArticles.length > 0 && (
              <section className="mt-12 pt-8 border-t border-gray-200">
                <h2 className="text-2xl font-serif text-main-dark mb-4">
                  Recommended Articles
                </h2>
                <Carousel desktop={2.4} mobile={1.2} initialSize={3}>
                  <LatestBlog articles={recommendedArticles} />
                </Carousel>
              </section>
            )}
          </article>
        </>
      );
    }

    const categoryData = await getCategoryPageData(slug, currentPage, 10);
    if (categoryData?.category) {
      const siteUrl = getStaticSiteUrl();
      return (
        <BlogCategoryView data={categoryData} slug={slug} siteUrl={siteUrl} />
      );
    }

    notFound();
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Error fetching blog slug:", error);
    }
    notFound();
  }
}
