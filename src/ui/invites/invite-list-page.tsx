import Link from "next/link";
import { INVITES_BASE_PATH, type InviteGroup } from "@/lib/invite-links";
import { toInviteCard, type InviteTemplateData } from "@/lib/invites";
import { generateInviteListStructuredData, jsonLd } from "@/lib/invite-seo-utils";
import InviteBreadcrumb from "./invite-breadcrumb";
import InviteGrid from "./invite-grid";

type Props = { group: InviteGroup; path: string; templates: InviteTemplateData[]; siblings: { name: string; href: string }[] };

/** Shared body of the category and religion pages. */
export default function InviteListPage({ group, path, templates, siblings }: Props) {
  return (
    <main className="mx-auto max-w-[1200px] px-4 py-6 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(generateInviteListStructuredData(group, path, templates, group.name)),
        }}
      />
      <InviteBreadcrumb
        crumbs={[{ name: "Home", href: "/" }, { name: "E-Invites", href: INVITES_BASE_PATH }, { name: group.name }]}
      />
      <h1 className="text-2xl font-semibold text-gray-800 md:text-3xl">{group.title}</h1>
      <p className="mb-8 mt-2 max-w-3xl text-gray-600">{group.intro}</p>

      {templates.length > 0 ? (
        <InviteGrid cards={templates.map(toInviteCard)} />
      ) : (
        <p className="rounded-md bg-main-light px-5 py-4 text-gray-700">
          There are no designs here yet.{" "}
          <Link href={INVITES_BASE_PATH} className="text-main-dark underline">
            See all e-invites
          </Link>
        </p>
      )}

      <nav aria-label="More e-invites" className="mt-14 border-t border-gray-200 pt-6">
        <h2 className="mb-3 text-lg font-semibold text-gray-800">More e-invites</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {siblings.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="text-main-dark hover:underline">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
