import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import {
  INVITES_BASE_PATH,
  getInviteCategory,
  inviteCategoryPath,
  inviteProductType,
  inviteTemplatePath,
} from "@/lib/invite-links";
import {
  getInviteTemplateBySlug,
  getInviteTemplates,
  getRelatedInviteTemplates,
  toInviteCard,
} from "@/lib/invites";
import { getInviteVersionsOf } from "@/lib/invite-versions";
import { generateInviteMetadata, generateInviteStructuredData, inviteUrl, jsonLd } from "@/lib/invite-seo-utils";
import InviteBreadcrumb from "@/ui/invites/invite-breadcrumb";
import { InviteFacts, InviteHowToOrder } from "@/ui/invites/invite-details";
import InviteMusicCredit from "@/ui/invites/invite-music-credit";
import InviteOffer from "@/ui/invites/invite-offer";
import InviteOrder from "@/ui/invites/invite-order";
import InvitePreview from "@/ui/invites/invite-preview";
import InviteRow from "@/ui/invites/invite-row";
import InviteSection from "@/ui/invites/invite-section";

export const revalidate = 300;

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
  // English is the default page of a design, so there is only one English page per design.
  if (t.path !== inviteTemplatePath(t.slug)) permanentRedirect(t.path);

  const productType = inviteProductType(t.categorySlugs);
  const category = getInviteCategory(t.categorySlugs[0]);
  const related = await getRelatedInviteTemplates(t);
  const versions = await getInviteVersionsOf(t.serial);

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

      <div className="grid gap-8 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12">
        <InvitePreview title={t.title} media={t.media} versions={versions} />

        <div className="min-w-0">
          <h1 className="text-2xl font-semibold text-gray-800 md:text-3xl">
            {t.title} {productType}
          </h1>
          <p className="mt-3 text-lg text-gray-600">{t.shortDescription}</p>

          {t.price ? (
            <InviteOffer price={t.price} salePrice={t.salePrice ?? null} saleEndsAt={t.saleEndsAt ?? null} />
          ) : (
            <p className="mt-5 text-lg font-semibold text-gray-800">Price on request</p>
          )}
          <InviteOrder title={t.title} templateId={t.templateId} url={inviteUrl(inviteTemplatePath(t.slug))} />
          <InviteFacts t={t} />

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

            <InviteHowToOrder t={t} />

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

          <InviteMusicCredit credit={t.musicCredit} />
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
