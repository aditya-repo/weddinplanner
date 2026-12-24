import { dmSans } from "@/style/dm-sans";
import Link from "next/link";
import {
  KUNDLI_MATCHING_PATH,
  MUHURAT_BASE_PATH,
  muhuratMonthPath,
  WEDDING_DATE_FINDER_PATH,
} from "@/lib/muhurat-links";

type SidebarLink = {
  label: string;
  href: string;
};

type SidebarGroup = {
  title: string;
  links: SidebarLink[];
};

type Props = {
  currentPath?: string;
};

function buildSidebarGroups(currentPath?: string): SidebarGroup[] {
  const guides: SidebarLink[] = [
    { label: "Free Kundli Matching", href: KUNDLI_MATCHING_PATH },
    { label: "Wedding Date Finder 2027", href: WEDDING_DATE_FINDER_PATH },
    { label: "Muhurat & Calendar Guide", href: MUHURAT_BASE_PATH },
    { label: "2027 Wedding Dates Calendar", href: `${MUHURAT_BASE_PATH}/2027` },
    { label: "2026 Wedding Dates Calendar", href: `${MUHURAT_BASE_PATH}/2026` },
    {
      label: "November 2026 Wedding Dates",
      href: muhuratMonthPath(2026, "november"),
    },
    {
      label: "December 2026 Wedding Dates",
      href: muhuratMonthPath(2026, "december"),
    },
  ];

  const comingSoon: SidebarLink[] = [
    { label: "2028 Wedding Dates", href: `${MUHURAT_BASE_PATH}/2028` },
  ];

  const more: SidebarLink[] = [
    { label: "Wedding Culture", href: "/wedding-culture" },
    { label: "E-Invites", href: "/e-invites" },
    { label: "Wedding Blog", href: "/blog" },
  ];

  const filterCurrent = (links: SidebarLink[]) =>
    links.filter((link) => link.href !== currentPath);

  return [
    {
      title: "Related Muhurat Guides",
      links: filterCurrent(guides),
    },
    {
      title: "Upcoming Calendars",
      links: filterCurrent(comingSoon),
    },
    {
      title: "Explore More",
      links: filterCurrent(more),
    },
  ].filter((group) => group.links.length > 0);
}

export default function MuhuratArticleSidebar({ currentPath }: Props) {
  const groups = buildSidebarGroups(currentPath);

  return (
    <aside className="hidden lg:block lg:w-64 xl:w-72 shrink-0 sticky top-24 self-start">
      <div className="space-y-5">
        {groups.map((group) => (
          <div
            key={group.title}
            className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-main-dark mb-3">
              {group.title}
            </h3>
            <ul className="space-y-2">
              {group.links.map((link) => (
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
        ))}
      </div>
    </aside>
  );
}

export function MuhuratArticleShell({
  children,
  currentPath,
}: {
  children: React.ReactNode;
  currentPath?: string;
}) {
  return (
    <div className={`mx-auto max-w-[1120px] px-4 py-8 md:py-12 pb-16 ${dmSans.className}`}>
      <div className="lg:flex lg:gap-10 lg:items-start">
        <div className="min-w-0 flex-1 max-w-4xl">{children}</div>
        <MuhuratArticleSidebar currentPath={currentPath} />
      </div>
    </div>
  );
}
