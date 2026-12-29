import { dmSans } from "@/style/dm-sans";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { jsonLd } from "@/lib/invite-seo-utils";
import CultureArticleSidebar from "@/ui/culture/culture-article-sidebar";
import { brandText, SITE_NAME } from "@/lib/brand";
import { prepareArticleHtml } from "@/lib/article-html";
import { getStaticSiteUrl } from "@/lib/site-config";
import {
  getPublishedWeddingCulturePages,
  getRelatedWeddingCulturePages,
  getWeddingCultureArticleBySlug,
} from "@/lib/wedding-culture";

export const revalidate = 300;

type Props = {
  params: Promise<{ slug: string }>;
};

// Pre-render only pages that exist; new pages are rendered on first request (ISR).
export async function generateStaticParams() {
  const pages = await getPublishedWeddingCulturePages();
  return pages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getWeddingCultureArticleBySlug(slug);
  if (!article) return { title: "Not Found" };

  const baseUrl = getStaticSiteUrl();
  const title = brandText(article.seoTitle || article.title);
  const description = brandText(article.seoDescription || article.excerpt || article.description);
  const canonical = `${baseUrl}/wedding-culture/${article.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      images: article.coverImage ? [{ url: article.coverImage, alt: article.coverImageAlt || title }] : undefined,
      publishedTime: article.createdAt,
      modifiedTime: article.updatedAt,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  };
}

export default async function WeddingCultureSlugPage({ params }: Props) {
  const { slug } = await params;
  const article = await getWeddingCultureArticleBySlug(slug);
  if (!article) notFound();

  const breadcrumbLabel = article.subCategory?.trim() || article.title;
  const related = await getRelatedWeddingCulturePages(article);
  const baseUrl = getStaticSiteUrl();
  const pageUrl = `${baseUrl}/wedding-culture/${article.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: brandText(article.seoTitle || article.title),
    description: article.seoDescription || article.excerpt || article.description,
    image: article.coverImage ? [article.coverImage] : undefined,
    datePublished: article.createdAt || undefined,
    dateModified: article.updatedAt || article.createdAt || undefined,
    author: article.author?.name
      ? { "@type": "Person", name: article.author.name }
      : { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME, url: baseUrl },
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    articleSection: article.category || "Wedding Culture",
    about: article.subCategory || undefined,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
      { "@type": "ListItem", position: 2, name: "Wedding Culture", item: `${baseUrl}/wedding-culture` },
      { "@type": "ListItem", position: 3, name: breadcrumbLabel, item: pageUrl },
    ],
  };

  const faqs =
    article.faqs?.filter(
      (f) =>
        f &&
        typeof f.question === "string" &&
        typeof f.answer === "string" &&
        f.question.trim() &&
        f.answer.trim()
    ) ?? [];

  return (
    <>
      <script
        id="wedding-culture-article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema) }}
      />
      <script
        id="wedding-culture-article-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }}
      />
      {faqs.length > 0 && (
        <script
          id="wedding-culture-article-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            }),
          }}
        />
      )}

      <div className="mx-auto max-w-[1120px] px-4 mt-4 py-2 pb-16">
      <div className="lg:flex lg:gap-10 lg:items-start">
      <article className={`min-w-0 flex-1 max-w-4xl ${dmSans.className}`}>
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li>
              <Link href="/" className="hover:text-main-dark">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/wedding-culture" className="hover:text-main-dark">
                Wedding Culture
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-400">{breadcrumbLabel}</li>
          </ol>
        </nav>

        <header className="mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-normal text-main-dark leading-tight mb-2">
            {article.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            {article.author?.name && <span>By {article.author.name}</span>}
            <time dateTime={article.createdAt}>
              {new Date(article.createdAt).toLocaleDateString()}
            </time>
          </div>
        </header>

        {article.coverImage && (
          <div className="mb-8">
            <Image
              src={article.coverImage}
              alt={article.coverImageAlt || article.title}
              width={1200}
              height={630}
              className="w-full h-auto rounded-lg"
              priority
            />
          </div>
        )}

        {article.htmlContent ? (
          <div className="article-content" dangerouslySetInnerHTML={{ __html: prepareArticleHtml(article.htmlContent, faqs.length ? "questions" : undefined) }} />
        ) : (
          <pre className="whitespace-pre-wrap rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-800">
            {JSON.stringify(article.body, null, 2)}
          </pre>
        )}

        {faqs.length > 0 && (
          <section id="questions" className="mt-12 border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-normal text-main-dark mb-4">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <details
                  key={`${faq.question}-${idx}`}
                  className="group rounded-md border border-gray-200 bg-white px-4 py-3 text-gray-800"
                >
                  <summary className="cursor-pointer list-none text-base sm:text-lg font-semibold text-main-dark flex items-center justify-between">
                    <span>{faq.question}</span>
                    <span className="ml-3 text-gray-400 group-open:hidden">+</span>
                    <span className="ml-3 text-gray-400 hidden group-open:inline">–</span>
                  </summary>
                  <div className="mt-2 text-sm leading-relaxed text-gray-700">{faq.answer}</div>
                </details>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12 border-t border-gray-200 pt-8" aria-labelledby="related-culture">
          <h2 id="related-culture" className="text-2xl font-normal text-main-dark mb-4">
            Explore more wedding traditions
          </h2>
          {related.length > 0 && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              {related.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={`/wedding-culture/${page.slug}`}
                    className="block rounded-md border border-gray-200 bg-white px-4 py-3 text-gray-800 hover:border-main-dark hover:text-main-dark"
                  >
                    <span className="block text-xs uppercase tracking-wide text-gray-400">
                      {page.category || "Wedding Culture"}
                    </span>
                    <span className="block">{page.subCategory || page.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link href="/wedding-culture" className="text-sm text-main-dark hover:underline">
            See all wedding traditions across India →
          </Link>
        </section>
      </article>
      <CultureArticleSidebar currentPath={`/wedding-culture/${article.slug}`} />
      </div>
      </div>
    </>
  );
}

