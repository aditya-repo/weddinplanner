import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  INVITES_BASE_PATH,
  formatInr,
  getInviteCategory,
  inviteCategoryPath,
  inviteClock,
  inviteLanguageName,
  inviteProductType,
} from "@/lib/invite-links";
import {
  getInviteTemplateBySlug,
  getInviteTemplates,
  getRelatedInviteTemplates,
  invitePrice,
  toInviteCard,
} from "@/lib/invites";
import { generateInviteMetadata, generateInviteStructuredData, jsonLd } from "@/lib/invite-seo-utils";
import InviteBreadcrumb from "@/ui/invites/invite-breadcrumb";
import InviteRow from "@/ui/invites/invite-row";

export const revalidate = 300;

const ORDER_EMAIL = "support@weddinplanner.com";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const templates = await getInviteTemplates();
  return templates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const template = await getInviteTemplateBySlug(slug);
  return template ? generateInviteMetadata(template) : { title: "Not Found" };
}

export default async function InviteTemplatePage({ params }: Props) {
  const { slug } = await params;
  const t = await getInviteTemplateBySlug(slug);
  if (!t) notFound();

  const productType = inviteProductType(t.categorySlugs);
  const category = getInviteCategory(t.categorySlugs[0]);
  const price = invitePrice(t);
  const related = await getRelatedInviteTemplates(t);
  const languages = (t.availableLanguages?.length ? t.availableLanguages : [t.language]).map(inviteLanguageName).join(", ");
  const d = t.delivery;
  const orderHref = `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent(`E-invite order: ${t.title} (${t.templateId})`)}`;

  const included: [string, string][] = [
    ...(d?.format && d.resolution && d.aspectRatio
      ? [["Format", `${d.format}, ${d.resolution.replace("x", " × ")} (${d.aspectRatio} vertical)`] as [string, string]]
      : []),
    ["Length", `${Math.round(t.media.durationSeconds)} seconds`],
    ["Language", languages],
    ...(t.theme ? [["Theme", t.theme] as [string, string]] : []),
    ...(t.colors?.length ? [["Colours", t.colors.join(", ")] as [string, string]] : []),
    ...(d?.turnaroundHours ? [["Ready in", `${d.turnaroundHours} hours`] as [string, string]] : []),
    ...(d?.revisions ? [["Revisions", String(d.revisions)] as [string, string]] : []),
    ["Template ID", t.templateId],
  ];

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-6 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(generateInviteStructuredData(t)) }}
      />
      <InviteBreadcrumb
        crumbs={[
          { name: "Home", href: "/" },
          { name: "E-Invites", href: INVITES_BASE_PATH },
          ...(category ? [{ name: category.name, href: inviteCategoryPath(category.slug) }] : []),
          { name: t.title },
        ]}
      />

      <div className="grid gap-8 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-14">
        <div>
          <video
            controls
            playsInline
            preload="none"
            poster={t.media.thumbnailUrl}
            width={t.media.width}
            height={t.media.height}
            aria-label={`${t.title} sample video, ${inviteClock(t.media.durationSeconds)}`}
            className="mx-auto h-auto max-h-[80vh] w-full max-w-[360px] rounded-md bg-black"
          >
            <source src={t.media.previewVideoUrl} type="video/mp4" />
          </video>
          <p className="mx-auto mt-3 max-w-[360px] text-xs text-gray-500">
            Watermarked sample. The names, dates and venue shown are fictional.
          </p>
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-gray-800 md:text-3xl">
            {t.title} {productType}
          </h1>
          <p className="mt-3 text-lg text-gray-600">{t.shortDescription}</p>

          <p className="mt-5 text-2xl font-semibold text-gray-800">
            {price ? (
              <>
                {formatInr(price)}
                {t.price && price < t.price && (
                  <s className="ml-2 text-base font-normal text-gray-500">{formatInr(t.price)}</s>
                )}
              </>
            ) : (
              <span className="text-lg">Price on request</span>
            )}
          </p>
          <a
            href={orderHref}
            className="mt-4 inline-block w-full max-w-sm rounded bg-main-dark px-6 py-3 text-center font-semibold text-white transition hover:bg-main-darker"
          >
            {price ? "Order by email" : "Ask for the price"}
          </a>

          <h2 className="mb-2 mt-8 text-lg font-semibold text-gray-800">What is included</h2>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-sm">
            {included.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-gray-500">{label}</dt>
                <dd className="text-gray-800 first-letter:uppercase">{value}</dd>
              </div>
            ))}
          </dl>

          {!!t.customisableFields?.length && (
            <>
              <h2 className="mb-2 mt-8 text-lg font-semibold text-gray-800">What you can change</h2>
              <ul className="flex flex-wrap gap-2 text-sm">
                {t.customisableFields.map((field) => (
                  <li key={field} className="rounded-full bg-main-light px-3 py-1 text-gray-800">
                    {field}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-800">About this design</h2>
          {t.description.split(/\n{2,}/).map((p) => (
            <p key={p.slice(0, 40)} className="mb-4 leading-relaxed text-gray-700">
              {p}
            </p>
          ))}

          <h2 className="mb-3 mt-8 text-xl font-semibold text-gray-800">How to order</h2>
          <ol className="list-decimal space-y-2 pl-5 text-gray-700">
            <li>
              Email{" "}
              <a href={orderHref} className="text-main-dark underline">
                {ORDER_EMAIL}
              </a>{" "}
              with the template ID {t.templateId}.
            </li>
            <li>Send the details for your invitation: {t.customisableFields?.join(", ").toLowerCase()}.</li>
            <li>After payment, your finished video without the watermark is sent through a private link that expires.</li>
          </ol>
        </section>

        {!!t.slides?.length && (
          <section>
            <h2 className="mb-1 text-xl font-semibold text-gray-800">Text in the sample video</h2>
            <p className="mb-4 text-sm text-gray-500">
              Fictional names, dates and venue, shown so you can see where your own details go.
            </p>
            <ol className="space-y-5">
              {t.slides.map((slide) => (
                <li key={slide.order} className="border-l-2 border-main-light pl-4">
                  <h3 className="text-sm font-semibold text-main-dark">
                    {slide.order}. {slide.heading}
                  </h3>
                  <p lang={t.language} className="mt-1 whitespace-pre-line text-sm leading-relaxed text-gray-700">
                    {slide.text}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>

      {!!t.faqs?.length && (
        <section className="mt-12 max-w-3xl">
          <h2 className="mb-4 text-xl font-semibold text-gray-800">Questions about this design</h2>
          <dl className="space-y-5">
            {t.faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="font-semibold text-gray-800">{faq.question}</dt>
                <dd className="mt-1 text-gray-700">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {t.musicCredit?.title && (
        <p className="mt-10 text-sm text-gray-600">
          Music:{" "}
          {t.musicCredit.sourceUrl ? (
            <a href={t.musicCredit.sourceUrl} rel="noopener" target="_blank" className="underline">
              {t.musicCredit.title}
            </a>
          ) : (
            t.musicCredit.title
          )}{" "}
          by {t.musicCredit.artist}, licensed under{" "}
          <a href={t.musicCredit.licenseUrl} rel="license noopener" target="_blank" className="underline">
            {t.musicCredit.license}
          </a>
          . Edited: trimmed to the video length with a fade-out.
        </p>
      )}

      {related.length > 0 && (
        <div className="mt-14 border-t border-gray-200 pt-8">
          <InviteRow title="Related designs" cards={related.map(toInviteCard)} />
        </div>
      )}
    </main>
  );
}
