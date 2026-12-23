"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faCalendarDays,
  faEnvelopeOpenText,
  faStar,
  faNewspaper,
} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { KUNDLI_MATCHING_PATH, MUHURAT_BASE_PATH, WEDDING_DATE_FINDER_PATH } from "@/lib/muhurat-links";
import { INVITES_BASE_PATH } from "@/lib/invite-links";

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
    label: "Kundali",
    href: KUNDLI_MATCHING_PATH,
    icon: faStar,
    match: (pathname) => pathname.startsWith(KUNDLI_MATCHING_PATH),
  },
  {
    label: "E-Invites",
    href: INVITES_BASE_PATH,
    icon: faEnvelopeOpenText,
    match: (pathname) => pathname.startsWith(INVITES_BASE_PATH),
  },
  {
    label: "Muhurat",
    href: MUHURAT_BASE_PATH,
    icon: faCalendarDays,
    match: (pathname) =>
      pathname.startsWith(MUHURAT_BASE_PATH) || pathname.startsWith(WEDDING_DATE_FINDER_PATH),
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
