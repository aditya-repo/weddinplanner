import { dmSans } from "@/style/dm-sans";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { jsonLd } from "@/lib/invite-seo-utils";
import CultureArticleSidebar from "@/ui/culture/culture-article-sidebar";
import { brandText, SITE_NAME } from "@/lib/brand";
import { prepareArticleHtml } from "@/lib/article-html";
import { getStaticSiteUrl } from "@/lib/site-config";
import { getWeddingCultureMenu, getWeddingCultureParentPage } from "@/lib/wedding-culture";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getWeddingCultureParentPage();
  const baseUrl = getStaticSiteUrl();
  const title = brandText(page?.seoTitle || page?.title || `Wedding Culture | ${SITE_NAME}`);
  const description = brandText(
    page?.seoDescription || page?.excerpt || page?.description || "Explore wedding culture across India."
  );

  return {
    title,
    description,
    alternates: { canonical: `${baseUrl}/wedding-culture` },
    openGraph: {
      title,
      description,
      url: `${baseUrl}/wedding-culture`,
      type: "website",
      images: page?.coverImage ? [{ url: page.coverImage, alt: page.coverImageAlt || title }] : undefined,
    },
  };
}

export default async function WeddingCulturePage() {
  const [page, menu] = await Promise.all([getWeddingCultureParentPage(), getWeddingCultureMenu()]);
  const baseUrl = getStaticSiteUrl();

  const faqs = page?.faqs?.filter(
    (f) =>
      f &&
      typeof f.question === "string" &&
      typeof f.answer === "string" &&
      f.question.trim() &&
      f.answer.trim()
  );

  return (
    <div className="mx-auto max-w-[1120px] px-4 mt-5 py-6 pb-16">
    <div className="lg:flex lg:gap-10 lg:items-start">
    <div className={`min-w-0 flex-1 max-w-4xl ${dmSans.className}`}>
      <script
        id="wedding-culture-parent-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
              {
                "@type": "ListItem",
                position: 2,
                name: "Wedding Culture",
                item: `${baseUrl}/wedding-culture`,
              },
            ],
          }),
        }}
      />

      {faqs && faqs.length > 0 && (
        <script
          id="wedding-culture-parent-faq-schema"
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

      <nav aria-label="Breadcrumb" className="mb-4">
        <ol className="flex items-center space-x-2 text-sm text-gray-500">
          <li>
            <Link href="/" className="hover:text-main-dark">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="text-gray-400">Wedding Culture</li>
        </ol>
      </nav>

      <header className="mb-6">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-normal text-main-dark leading-tight mb-2">
          {page?.title || "Wedding Culture"}
        </h1>
      </header>

      {page?.coverImage && (
        <div className="mb-8">
          <Image
            src={page.coverImage}
            alt={page.coverImageAlt || page.title || "Wedding culture cover"}
            width={1200}
            height={630}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            className="w-full h-auto rounded-lg"
            quality={75}

            priority
          />
        </div>
      )}

      {page?.htmlContent ? (
        <div className="article-content" dangerouslySetInnerHTML={{ __html: prepareArticleHtml(page.htmlContent, faqs?.length ? "questions" : undefined) }} />
      ) : page?.body ? (
        <pre className="whitespace-pre-wrap rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-800">
          {JSON.stringify(page.body, null, 2)}
        </pre>
      ) : (
        <p className="text-gray-600">Content coming soon.</p>
      )}

      <section className="mt-10 border-t border-gray-200 pt-8">
        <h2 className="text-2xl font-normal text-main-dark mb-4">Explore by region, religion and ritual</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menu.map((col) => (
            <div key={col.label} className="rounded-lg border border-gray-200 bg-white p-5">
              <h3 className="font-semibold text-gray-900 mb-3">{col.label}</h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
                {col.items.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <Link href={item.href} className="hover:underline hover:text-main-dark">
                        {item.label}
                      </Link>
                    ) : (
                      <span className="text-gray-400">{item.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </section>

      {faqs && faqs.length > 0 && (
        <section id="questions" className="mt-12 border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-normal text-main-dark mb-4">Frequently Asked Questions</h2>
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
    </div>
    <CultureArticleSidebar currentPath="/wedding-culture" />
    </div>
    </div>
  );
}

