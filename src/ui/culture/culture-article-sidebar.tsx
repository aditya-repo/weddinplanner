import Link from "next/link";
import { getWeddingCultureMenu } from "@/lib/wedding-culture";
import { MUHURAT_BASE_PATH } from "@/lib/muhurat-links";
import { SHOPPING_GUIDE_BASE } from "@/lib/shopping-guide";

type SidebarLink = { label: string; href: string };
type SidebarGroup = { title: string; links: SidebarLink[] };

const CULTURE_BASE = "/wedding-culture";

const exploreMore: SidebarGroup = {
  title: "Explore More",
  links: [
    { label: "Wedding Culture Guide", href: CULTURE_BASE },
    { label: "Muhurat & Calendar", href: MUHURAT_BASE_PATH },
    { label: "Shopping Guide", href: SHOPPING_GUIDE_BASE },
    { label: "Wedding Blog", href: "/blog" },
  ],
};

/**
 * Sidebar for wedding culture pages. Each menu group (regions, religions,
 * rituals) lists only its published pages, so every link opens a live page.
 */
export default async function CultureArticleSidebar({
  currentPath = CULTURE_BASE,
}: {
  currentPath?: string;
}) {
  const menu = await getWeddingCultureMenu();

  const groups: SidebarGroup[] = [
    ...menu.map((group) => ({
      title: group.label,
      links: group.items
        .filter((item): item is { label: string; href: string } => !!item.href)
        .map((item) => ({ label: item.label, href: item.href })),
    })),
    exploreMore,
  ];

  return (
    <aside className="hidden lg:block lg:w-64 xl:w-72 shrink-0 sticky top-24 self-start">
      <div className="space-y-5">
        {groups.map((group) => {
          const links = group.links.filter((l) => l.href !== currentPath);
          if (!links.length) return null;
          return (
            <div
              key={group.title}
              className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
            >
              <h3 className="text-sm font-semibold text-main-dark mb-3">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 hover:text-main-dark hover:underline leading-snug block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
