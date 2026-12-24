import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  INVITES_BASE_PATH,
  getInviteCategory,
  inviteCategoryPath,
  inviteLanguageName,
} from "@/lib/invite-links";
import { generateInviteStructuredData, generateInviteVersionMetadata, inviteUrl, jsonLd } from "@/lib/invite-seo-utils";
import { getInviteVersion, getInviteVersionLinks, getInviteVersionsOf } from "@/lib/invite-versions";
import { getInviteTemplateBySerial, getRelatedInviteTemplates, toInviteCard } from "@/lib/invites";
import InviteBreadcrumb from "@/ui/invites/invite-breadcrumb";
import { InviteFacts, InviteHowToOrder } from "@/ui/invites/invite-details";
import InviteMusicCredit from "@/ui/invites/invite-music-credit";
import InviteOffer from "@/ui/invites/invite-offer";
import InviteOrder from "@/ui/invites/invite-order";
import InvitePreview from "@/ui/invites/invite-preview";
import InviteRow from "@/ui/invites/invite-row";
import InviteSection from "@/ui/invites/invite-section";

export const revalidate = 300;

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateStaticParams() {
  return (await getInviteVersionLinks()).map((v) => ({ lang: v.language, slug: v.slug }));
}

async function load({ params }: Props) {
  const { lang, slug } = await params;
  const v = await getInviteVersion(lang, slug);
  // Price, theme and offer live on the template, and hiding it hides its languages too.
  const t = v && (await getInviteTemplateBySerial(v.serial));
  return v && t ? { v, t, versions: await getInviteVersionsOf(v.serial) } : null;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const page = await load(props);
  return page ? generateInviteVersionMetadata(page.v, page.versions) : { title: "Not Found" };
}

/** A design in one language, with the whole page text in that language. */
export default async function InviteVersionPage(props: Props) {
  const page = await load(props);
  if (!page) notFound();
  const { v, t, versions } = page;
  const category = getInviteCategory(t.categorySlugs[0]);
  const related = await getRelatedInviteTemplates(t);

  return (
    <main lang={v.language} className="mx-auto max-w-[1200px] px-4 py-6 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(generateInviteStructuredData(t, v)) }}
      />
      <InviteBreadcrumb
        crumbs={[
          { name: "Home", href: "/" },
          { name: "E-Invites", href: INVITES_BASE_PATH },
          ...(category ? [{ name: category.name, href: inviteCategoryPath(category.slug) }] : []),
          { name: v.title },
        ]}
      />

      <div className="grid gap-8 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12">
        <InvitePreview title={v.title} media={v.media} versions={versions} current={v.language} />

        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-snug text-gray-800 md:text-3xl md:leading-snug">{v.h1}</h1>
          <p className="mt-3 text-lg text-gray-600">{v.seoDescription}</p>

          {t.price ? (
            <div lang="en">
              <InviteOffer price={t.price} salePrice={t.salePrice ?? null} saleEndsAt={t.saleEndsAt ?? null} />
            </div>
          ) : null}
          <InviteOrder title={t.title} templateId={t.templateId} language={inviteLanguageName(v.language)} url={inviteUrl(v.path)} />
          {v.language === "en" && <InviteFacts t={t} />}

          <div className="mt-8 border-t border-gray-200">
            {v.sections.map((s) => (
              <InviteSection key={s.heading} title={s.heading} open>
                <p className="leading-relaxed text-gray-700">{s.text}</p>
              </InviteSection>
            ))}
            <InviteSection title={v.slidesHeading}>
              <ol className="space-y-5">
                {v.slides.map((slide) => (
                  <li key={slide.order}>
                    <h3 className="text-sm font-semibold text-main-dark">
                      {slide.order}. {slide.heading}
                    </h3>
                    <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-gray-700">{slide.text}</p>
                  </li>
                ))}
              </ol>
            </InviteSection>
            {v.language === "en" && <InviteHowToOrder t={t} />}
            <InviteSection title={v.faqHeading} open>
              <dl className="space-y-5">
                {v.faqs.map((faq) => (
                  <div key={faq.question}>
                    <dt className="font-semibold text-gray-800">{faq.question}</dt>
                    <dd className="mt-1 text-gray-700">{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </InviteSection>
          </div>

          <div lang="en">
            {v.language !== "en" && (
              <p className="mt-6 text-sm">
                <Link href={t.path} className="text-main-dark underline">
                  All details of {t.title} in English
                </Link>
              </p>
            )}
            <InviteMusicCredit credit={t.musicCredit} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div lang="en" className="mt-14 border-t border-gray-200 pt-8">
          <InviteRow title="Related designs" cards={related.map(toInviteCard)} />
        </div>
      )}
    </main>
  );
}
