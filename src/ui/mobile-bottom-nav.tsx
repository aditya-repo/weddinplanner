"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faCalendarDays,
  faChartLine,
  faCartShopping,
  faNewspaper,
} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { MUHURAT_BASE_PATH } from "@/lib/muhurat-links";
import { liveHref } from "@/lib/site-routes";

type Tab = {
  label: string;
  href: string;
  icon: IconDefinition;
  match: (pathname: string) => boolean;
};

const tabs: Tab[] = [
  {
    label: "Home",
    href: "/",
    icon: faHouse,
    match: (pathname) => pathname === "/",
  },
  {
    label: "Muhurat",
    href: MUHURAT_BASE_PATH,
    icon: faCalendarDays,
    match: (pathname) => pathname.startsWith(MUHURAT_BASE_PATH),
  },
  {
    label: "Trending",
    href: liveHref("/wedding-trends"),
    icon: faChartLine,
    match: (pathname) =>
      pathname.startsWith("/wedding-trends") ||
      pathname.startsWith("/coming-soon/wedding-trends") ||
      pathname.startsWith("/real-weddings"),
  },
  {
    label: "Shopping",
    href: "/shopping-guide",
    icon: faCartShopping,
    match: (pathname) => pathname.startsWith("/shopping-guide"),
  },
  {
    label: "Blogs",
    href: "/blog",
    icon: faNewspaper,
    match: (pathname) => pathname.startsWith("/blog"),
  },
];

export default function MobileBottomNav() {
  const pathname = usePathname() || "/";

  return (
    <nav
      aria-label="Mobile primary"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-main-light bg-white shadow-[0_-2px_8px_rgba(0,0,0,0.06)] md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-5 h-12">
        {tabs.map((tab) => {
          const active = tab.match(pathname);
          return (
            <li key={tab.href} className="min-w-0">
              <Link
                href={tab.href}
                className={`flex h-full flex-col items-center justify-center gap-0.5 px-1 text-[10px] leading-none transition ${
                  active
                    ? "text-accent font-semibold"
                    : "text-gray-500 hover:text-accent"
                }`}
                aria-current={active ? "page" : undefined}
              >
                <FontAwesomeIcon
                  icon={tab.icon}
                  className={`!h-5 !w-5 ${active ? "text-accent" : "text-gray-500"}`}
                />
                <span className="truncate">{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
