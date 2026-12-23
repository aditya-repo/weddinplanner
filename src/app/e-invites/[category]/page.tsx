import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInviteCategory, inviteCategories, inviteCategoryPath } from "@/lib/invite-links";
import { getInviteTemplatesByCategory } from "@/lib/invites";
import { generateInviteListMetadata } from "@/lib/invite-seo-utils";
import InviteListPage from "@/ui/invites/invite-list-page";

export const revalidate = 300;
export const dynamicParams = false;

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return inviteCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const group = getInviteCategory(category);
  if (!group) return { title: "Not Found" };
  return generateInviteListMetadata(group, inviteCategoryPath(category), await getInviteTemplatesByCategory(category));
}

export default async function InviteCategoryPage({ params }: Props) {
  const { category } = await params;
  const group = getInviteCategory(category);
  if (!group) notFound();
  return (
    <InviteListPage
      group={group}
      path={inviteCategoryPath(category)}
      templates={await getInviteTemplatesByCategory(category)}
      siblings={inviteCategories
        .filter((c) => c.slug !== category)
        .map((c) => ({ name: c.name, href: inviteCategoryPath(c.slug) }))}
    />
  );
}
