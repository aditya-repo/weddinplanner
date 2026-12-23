import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInviteReligion, inviteReligionPath, inviteReligions } from "@/lib/invite-links";
import { getInviteTemplatesByReligion } from "@/lib/invites";
import { generateInviteListMetadata } from "@/lib/invite-seo-utils";
import InviteListPage from "@/ui/invites/invite-list-page";

export const revalidate = 300;
export const dynamicParams = false;

type Props = { params: Promise<{ religion: string }> };

export function generateStaticParams() {
  return inviteReligions.map((r) => ({ religion: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { religion } = await params;
  const group = getInviteReligion(religion);
  if (!group) return { title: "Not Found" };
  return generateInviteListMetadata(group, inviteReligionPath(religion), await getInviteTemplatesByReligion(religion));
}

export default async function InviteReligionPage({ params }: Props) {
  const { religion } = await params;
  const group = getInviteReligion(religion);
  if (!group) notFound();
  return (
    <InviteListPage
      group={group}
      path={inviteReligionPath(religion)}
      templates={await getInviteTemplatesByReligion(religion)}
      siblings={inviteReligions
        .filter((r) => r.slug !== religion)
        .map((r) => ({ name: `${r.name} invitations`, href: inviteReligionPath(r.slug) }))}
    />
  );
}
