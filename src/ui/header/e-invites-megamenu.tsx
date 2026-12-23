"use client";

import Link from "next/link";
import {
  inviteCategories,
  inviteCategoryPath,
  inviteReligionPath,
  inviteReligions,
} from "@/lib/invite-links";

export default function EInvitesMegamenu() {
  return (
    <div className="w-[520px] bg-white text-gray-700 flex gap-8 py-4 px-4 text-sm shadow-lg">
      {/* Column 1: Category */}
      <div className="flex flex-col pl-5 min-w-0 flex-1">
        <p className="font-semibold text-main-dark mb-1.5">Category</p>
        {inviteCategories.map((item) => (
          <Link
            key={item.slug}
            href={inviteCategoryPath(item.slug)}
            className="hover:underline hover:text-main-dark mb-1"
          >
            <p>{item.name}</p>
          </Link>
        ))}
      </div>

      {/* Column 2: By Religion */}
      <div className="flex flex-col pl-5 min-w-0 flex-1">
        <p className="font-semibold text-main-dark mb-1.5">By Religion</p>
        {inviteReligions.map((item) => (
          <Link
            key={item.slug}
            href={inviteReligionPath(item.slug)}
            className="hover:underline hover:text-main-dark mb-1"
          >
            <p>{item.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
