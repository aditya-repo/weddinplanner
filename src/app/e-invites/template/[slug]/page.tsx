import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import {
  INVITES_BASE_PATH,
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
  toInviteCard,
} from "@/lib/invites";
import { generateInviteMetadata, generateInviteStructuredData, jsonLd } from "@/lib/invite-seo-utils";
import InviteBreadcrumb from "@/ui/invites/invite-breadcrumb";
import InviteOffer from "@/ui/invites/invite-offer";
import InviteRow from "@/ui/invites/invite-row";
import InviteSection from "@/ui/invites/invite-section";
import InviteVideo from "@/ui/invites/invite-video";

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
  const related = await getRelatedInviteTemplates(t);
  const languages = (t.availableLanguages?.length ? t.availableLanguages : [t.language]).map(inviteLanguageName).join(", ");
  const d = t.delivery;
  // The poster is the largest thing on screen: serve a resized copy and fetch it first.
  const poster = `/_next/image?url=${encodeURIComponent(t.media.thumbnailUrl)}&w=750&q=70`;
  preload(poster, { as: "image", fetchPriority: "high" });
  const orderHref = `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent(`E-invite order: ${t.title} (${t.templateId})`)}`;

  const included: [string, string][] = [
    ...(d?.format && d.resolution && d.aspectRatio
      ? [["Format", `${d.format}, ${d.resolution.replace("x", " × ")} (${d.aspectRatio} vertical)`] as [string, string]]
      : []),
    ["Length", `${Math.round(t.media.durationSeconds)} seconds`],
    ["Sample language", languages],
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
        {/* Stays in view while the details scroll; on phones it scrolls away so the text has room. */}
        <div className="mx-auto w-full max-w-[min(360px,calc((100svh-7rem)*9/16))] self-start md:sticky md:top-4">
          <InviteVideo
            src={t.media.previewVideoUrl}
            poster={poster}
            width={t.media.width}
            height={t.media.height}
            label={`${t.title} sample video, ${inviteClock(t.media.durationSeconds)}`}
          />
          <p className="mt-3 text-xs text-gray-500">
            Watermarked sample. The names, dates and venue shown are fictional.
          </p>
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-gray-800 md:text-3xl">
            {t.title} {productType}
          </h1>
          <p className="mt-3 text-lg text-gray-600">{t.shortDescription}</p>

          {t.price ? (
            <InviteOffer price={t.price} salePrice={t.salePrice ?? null} saleEndsAt={t.saleEndsAt ?? null} />
          ) : (
            <p className="mt-5 text-lg font-semibold text-gray-800">Price on request</p>
          )}
          <a
            href={orderHref}
            className="mt-4 inline-block w-full max-w-sm rounded bg-main-dark px-6 py-3 text-center font-semibold text-white transition hover:bg-main-darker"
          >
            {t.price ? "Order by email" : "Ask for the price"}
          </a>
          {t.availability === "InStock" && (
            <p className="mt-2 text-sm text-gray-600">Available to order. Sent digitally, ready to share on WhatsApp.</p>
          )}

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

          <div className="mt-8 border-t border-gray-200">
            <InviteSection title="About this design" open>
              {t.description.split(/\n{2,}/).map((p) => (
                <p key={p.slice(0, 40)} className="mb-4 leading-relaxed text-gray-700 last:mb-0">
                  {p}
                </p>
              ))}
            </InviteSection>

            {!!t.slides?.length && (
              <InviteSection title="Text in the video">
                <p className="mb-4 text-sm text-gray-500">
                  Fictional names, dates and venue, shown so you can see where your own details go.
                </p>
                <ol className="space-y-5">
                  {t.slides.map((slide) => (
                    <li key={slide.order}>
                      <h3 className="text-sm font-semibold text-main-dark">
                        {slide.order}. {slide.heading}
                      </h3>
                      <p lang={t.language} className="mt-1 whitespace-pre-line text-sm leading-relaxed text-gray-700">
                        {slide.text}
                      </p>
                    </li>
                  ))}
                </ol>
              </InviteSection>
            )}

            <InviteSection title="How to order">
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
            </InviteSection>

            {!!t.faqs?.length && (
              <InviteSection title="Questions about this design">
                <dl className="space-y-5">
                  {t.faqs.map((faq) => (
                    <div key={faq.question}>
                      <dt className="font-semibold text-gray-800">{faq.question}</dt>
                      <dd className="mt-1 text-gray-700">{faq.answer}</dd>
                    </div>
                  ))}
                </dl>
              </InviteSection>
            )}
          </div>

          {t.musicCredit?.title && (
            <p className="mt-6 text-sm text-gray-600">
              Music in the sample:{" "}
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
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-14 border-t border-gray-200 pt-8">
          <InviteRow title="Related designs" cards={related.map(toInviteCard)} />
        </div>
      )}
    </main>
  );
}
