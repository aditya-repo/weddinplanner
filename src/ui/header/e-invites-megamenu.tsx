"use client";

import Link from "next/link";

// First column: Category
const categoryItems = [
  { name: "Wedding Card Designs", link: "wedding-card-designs" },
  { name: "Invitation Video Templates", link: "invitation-video-templates" },
  { name: "Save the Date Templates", link: "save-the-date-templates" },
  { name: "Traditional Invitations", link: "traditional-invitations" },
];

// Second column: By Religion
const religionItems = [
  { name: "Hindu", link: "hindu" },
  { name: "Muslim", link: "muslim" },
  { name: "Christian", link: "christian" },
  { name: "Sikh", link: "sikh" },
];

const basePath = "/e-invites";

export default function EInvitesMegamenu() {
  return (
    <div className="w-[820px] bg-white text-gray-700 flex gap-8 py-4 px-4 text-sm shadow-lg">
      {/* Column 1: Category */}
      <div className="flex flex-col pl-5 min-w-0 flex-1">
        <p className="font-semibold text-main-dark mb-1.5">Category</p>
        {categoryItems.map((item) => (
          <Link
            key={item.link}
            href={`${basePath}/${item.link}`}
            className="hover:underline hover:text-main-dark mb-1"
          >
            <p>{item.name}</p>
          </Link>
        ))}
      </div>

      {/* Column 2: By Religion */}
      <div className="flex flex-col pl-5 min-w-0 flex-1">
        <p className="font-semibold text-main-dark mb-1.5">By Religion</p>
        {religionItems.map((item) => (
          <Link
            key={item.link}
            href={`${basePath}/religion/${item.link}`}
            className="hover:underline hover:text-main-dark mb-1"
          >
            <p>{item.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
