"use client";

import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import BrandMark from "@/ui/brand-mark";
import type { WeddingCultureMenu } from "@/lib/wedding-culture-megamenu";
// import { liveHref } from "@/lib/site-routes"; // used by Trending
import {
  KUNDLI_MATCHING_PATH,
  MUHURAT_BASE_PATH,
  muhuratMonthHref,
  muhuratRegionHref,
  muhuratMonths2027,
  muhuratRegions,
  WEDDING_DATE_FINDER_PATH,
} from "@/lib/muhurat-links";
import {
  shoppingGuideClusters,
  shoppingTopicHref,
} from "@/lib/shopping-guide";
import {
  INVITES_BASE_PATH,
  inviteCategories,
  inviteCategoryPath,
  inviteReligionPath,
  inviteReligions,
} from "@/lib/invite-links";

type NavChild = { name: string; link: string };
type NavSection = {
  title: string;
  children: NavChild[];
};

const muhuratSections: NavSection[] = [
  {
    title: "Free Tools",
    children: [
      { name: "Kundli Matching", link: KUNDLI_MATCHING_PATH },
      { name: "Wedding Date Finder", link: WEDDING_DATE_FINDER_PATH },
    ],
  },
  {
    title: "By Year",
    children: [
      { name: "2026 Wedding Dates", link: `${MUHURAT_BASE_PATH}/2026` },
      { name: "2027 Wedding Dates", link: `${MUHURAT_BASE_PATH}/2027` },
      { name: "2028 Wedding Dates", link: `${MUHURAT_BASE_PATH}/2028` },
    ],
  },
  {
    title: "By Month (2027)",
    children: muhuratMonths2027.map((month) => ({
      name: month.name,
      link: muhuratMonthHref(2027, month.slug),
    })),
  },
  {
    title: "By Region/Tradition",
    children: muhuratRegions.map((region) => ({
      name: region.name,
      link: muhuratRegionHref(region.slug),
    })),
  },
];

// Hidden until the Trending pages are built
// const realWeddingsSections: NavSection[] = [
//   {
//     title: "By State/Region",
//     children: [
//       { name: "Bihar Real Weddings", link: liveHref("/wedding-trends/state/bihar") },
//       {
//         name: "North Indian Real Weddings",
//         link: liveHref("/wedding-trends/state/north-indian"),
//       },
//       {
//         name: "South Indian Real Weddings",
//         link: liveHref("/wedding-trends/state/south-indian"),
//       },
//       { name: "Bengali Real Weddings", link: liveHref("/wedding-trends/state/bengali") },
//       {
//         name: "Destination Weddings (India)",
//         link: liveHref("/wedding-trends/state/destination-india"),
//       },
//     ],
//   },
//   {
//     title: "By Theme",
//     children: [
//       {
//         name: "Traditional & Cultural",
//         link: liveHref("/wedding-trends/theme/traditional-cultural"),
//       },
//       {
//         name: "Minimalist/Budget Weddings",
//         link: liveHref("/wedding-trends/theme/minimalist-budget"),
//       },
//       {
//         name: "Royal/Palace Weddings",
//         link: liveHref("/wedding-trends/theme/royal-palace"),
//       },
//       {
//         name: "Beach & Destination",
//         link: liveHref("/wedding-trends/theme/beach-destination"),
//       },
//       {
//         name: "Intimate/Small Weddings",
//         link: liveHref("/wedding-trends/theme/intimate-small"),
//       },
//     ],
//   },
//   {
//     title: "By Budget",
//     children: [
//       {
//         name: "Under ₹5 Lakh Weddings",
//         link: liveHref("/wedding-trends/budget/under-5-lakh"),
//       },
//       { name: "₹5-15 Lakh Weddings", link: liveHref("/wedding-trends/budget/5-15-lakh") },
//       {
//         name: "₹15-30 Lakh Weddings",
//         link: liveHref("/wedding-trends/budget/15-30-lakh"),
//       },
//       {
//         name: "Luxury Weddings (₹30L+)",
//         link: liveHref("/wedding-trends/budget/luxury-30l-plus"),
//       },
//     ],
//   },
//   {
//     title: "By Element",
//     children: [
//       {
//         name: "Real Bridal Looks",
//         link: liveHref("/wedding-trends/element/real-bridal-looks"),
//       },
//       {
//         name: "Real Mandap & Decor",
//         link: liveHref("/wedding-trends/element/real-mandap-decor"),
//       },
//       {
//         name: "Real Mehendi Designs",
//         link: liveHref("/wedding-trends/element/real-mehendi-designs"),
//       },
//       {
//         name: "Real Wedding Videos/Reels",
//         link: liveHref("/wedding-trends/element/real-wedding-videos-reels"),
//       },
//     ],
//   },
// ];

const shoppingGuideSections: NavSection[] = shoppingGuideClusters.map(
  (cluster) => ({
    title: cluster.title,
    children: cluster.topics.map((topic) => ({
      name: topic.name,
      link: shoppingTopicHref(topic.slug),
    })),
  })
);

const eInvitesSections: NavSection[] = [
  {
    title: "Category",
    children: inviteCategories.map((c) => ({ name: c.name, link: inviteCategoryPath(c.slug) })),
  },
  {
    title: "By Religion",
    children: inviteReligions.map((r) => ({ name: r.name, link: inviteReligionPath(r.slug) })),
  },
];

function MobileDropdownSection({ section }: { section: NavSection }) {
  return (
    <details className="group">
      <summary className="flex justify-between items-center py-1 px-6 cursor-pointer list-none text-main-dark">
        <span className="font-normal text-main-dark">{section.title}</span>
        <FontAwesomeIcon
          icon={faAngleDown}
          className="w-4 text-main-dark transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div className="pl-6 space-y-0.5">
        {section.children.map((child) => (
          <Link
            key={child.link}
            href={child.link}
            className="block cursor-pointer text-gray-600 hover:text-main-dark py-0"
          >
            {child.name}
          </Link>
        ))}
      </div>
    </details>
  );
}

function MobileNavGroup({
  title,
  href,
  sections,
}: {
  title: string;
  href: string;
  sections: NavSection[];
}) {
  return (
    <div className="border-b border-gray-100 pb-2 mb-1">
      <div className="pt-2 pb-1 px-6">
        <Link href={href} className="font-semibold text-main-dark">
          {title}
        </Link>
      </div>
      {sections.map((section) => (
        <MobileDropdownSection key={section.title} section={section} />
      ))}
    </div>
  );
}

const MobileNavBar: React.FC<{ cultureMenu?: WeddingCultureMenu }> = ({
  cultureMenu = [],
}) => {
  // Only pages that are published get a link; unbuilt states are left out.
  const weddingCultureSections: NavSection[] = cultureMenu
    .map((group) => ({
      title: group.label,
      children: group.items
        .filter((item): item is { label: string; href: string } => !!item.href)
        .map((item) => ({ name: item.label, link: item.href })),
    }))
    .filter((section) => section.children.length > 0);

  return (
    <div className="bg-white text-gray-600 text-sm z-100 overflow-y-auto">
      <div className="flex gap-2 py-4 px-6 items-center border-b border-gray-200">
        <BrandMark
          size={28}
          textClassName="text-lg text-main-dark font-[cursive]"
        />
      </div>

      <MobileNavGroup
        title="Muhurat & Calendar"
        href={MUHURAT_BASE_PATH}
        sections={muhuratSections}
      />

      <MobileNavGroup
        title="Wedding Culture"
        href="/wedding-culture"
        sections={weddingCultureSections}
      />

      {/* Hidden until the Trending pages are built
      <MobileNavGroup
        title="Trending"
        href={liveHref("/wedding-trends")}
        sections={realWeddingsSections}
      />
      */}

      <MobileNavGroup
        title="Shopping Guide"
        href="/shopping-guide"
        sections={shoppingGuideSections}
      />

      <MobileNavGroup
        title="E-Invites"
        href={INVITES_BASE_PATH}
        sections={eInvitesSections}
      />

      <div className="pt-3 pb-2 px-6">
        <Link href="/blog" className="font-semibold text-main-dark">
          Blogs
        </Link>
      </div>
    </div>
  );
};

export default MobileNavBar;
