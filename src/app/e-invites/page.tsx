import type { Metadata } from "next";
import Link from "next/link";
import { INVITES_BASE_PATH, inviteCategories, inviteCategoryPath, inviteReligionPath, inviteReligions } from "@/lib/invite-links";
import { getInviteTemplates, toInviteCard } from "@/lib/invites";
import { generateInviteListMetadata, generateInviteListStructuredData, jsonLd } from "@/lib/invite-seo-utils";
import { inviteHubFaqs } from "@/lib/invite-faqs";
import InviteBreadcrumb from "@/ui/invites/invite-breadcrumb";
import InviteRow from "@/ui/invites/invite-row";

export const revalidate = 300;

const page = {
  title: "Digital Wedding Invitation Videos",
  seoTitle: "Digital Wedding Invitations India | Videos for WhatsApp",
  description:
    "Digital wedding invitations for India, made as videos in Hindi and English: shaadi cards, save the dates and caricature e-invites to share on WhatsApp.",
};

export async function generateMetadata(): Promise<Metadata> {
  return generateInviteListMetadata(page, INVITES_BASE_PATH, await getInviteTemplates());
}

export default async function EInvitesPage() {
  const templates = await getInviteTemplates();
  const rows = inviteCategories
    .map((c) => ({ ...c, cards: templates.filter((t) => t.categorySlugs.includes(c.slug)).map(toInviteCard) }))
    .filter((row) => row.cards.length > 0);

  const faqs = inviteHubFaqs(templates);

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-6 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(generateInviteListStructuredData(page, INVITES_BASE_PATH, templates, undefined, faqs)),
        }}
      />
      <InviteBreadcrumb crumbs={[{ name: "Home", href: "/" }, { name: "E-Invites" }]} />
      <h1 className="text-2xl font-semibold text-gray-800 md:text-3xl">{page.title}</h1>
      <p className="mb-8 mt-2 max-w-3xl text-gray-600">
        Wedding invitations made as vertical videos for phones, ready to share on WhatsApp. Watch the full sample of any design, then have
        it made with your own names, date, events and venue.
      </p>

      {rows.length > 0 ? (
        rows.map((row) => (
          <InviteRow key={row.slug} title={row.name} href={inviteCategoryPath(row.slug)} cards={row.cards} />
        ))
      ) : (
        <p className="rounded-md bg-main-light px-5 py-4 text-gray-700">Our first designs are being added.</p>
      )}

      <section className="border-t border-gray-200 pt-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-800">Browse by religion</h2>
        <ul className="flex flex-wrap gap-3">
          {inviteReligions.map((r) => (
            <li key={r.slug}>
              <Link
                href={inviteReligionPath(r.slug)}
                className="block rounded-full border border-gray-300 bg-white px-4 py-1.5 text-sm text-gray-700 hover:border-main-dark hover:text-main-dark"
              >
                {r.name} invitations
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 max-w-3xl text-gray-700">
        <h2 className="mb-2 text-xl font-semibold text-gray-800">What a video invitation covers</h2>
        <p>
          Most designs run for about a minute and a half and follow the order of a printed card: an opening
          blessing, the couple&apos;s names and date, the two families, the programme, the wedding and dinner,
          and a closing line. The names, dates and venues in every sample are fictional.
        </p>
      </section>

      <section className="mt-10 max-w-3xl">
        <h2 className="mb-4 text-xl font-semibold text-gray-800">Common questions</h2>
        <dl className="space-y-5">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <dt className="font-semibold text-gray-800">{faq.question}</dt>
              <dd className="mt-1 text-gray-700">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
