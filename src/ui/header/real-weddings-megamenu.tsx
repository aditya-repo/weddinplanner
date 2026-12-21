"use client";

import Link from "next/link";
import { megamenuColumnBg } from "./megamenu-column-bg";
import { liveHref } from "@/lib/site-routes";

const byStateRegion = [
  { name: "Bihar Real Weddings", link: "bihar" },
  { name: "North Indian Real Weddings", link: "north-indian" },
  { name: "South Indian Real Weddings", link: "south-indian" },
  { name: "Bengali Real Weddings", link: "bengali" },
  { name: "Destination Weddings (India)", link: "destination-india" },
];

const byTheme = [
  { name: "Traditional & Cultural", link: "traditional-cultural" },
  { name: "Minimalist/Budget Weddings", link: "minimalist-budget" },
  { name: "Royal/Palace Weddings", link: "royal-palace" },
  { name: "Beach & Destination", link: "beach-destination" },
  { name: "Intimate/Small Weddings", link: "intimate-small" },
];

const byBudget = [
  { name: "Under ₹5 Lakh Weddings", link: "under-5-lakh" },
  { name: "₹5-15 Lakh Weddings", link: "5-15-lakh" },
  { name: "₹15-30 Lakh Weddings", link: "15-30-lakh" },
  { name: "Luxury Weddings (₹30L+)", link: "luxury-30l-plus" },
];

const byElement = [
  { name: "Real Bridal Looks", link: "real-bridal-looks" },
  { name: "Real Mandap & Decor", link: "real-mandap-decor" },
  { name: "Real Mehendi Designs", link: "real-mehendi-designs" },
  { name: "Real Wedding Videos/Reels", link: "real-wedding-videos-reels" },
];

const basePath = "/wedding-trends";

const columns = [
  {
    title: "By State/Region",
    items: byStateRegion,
    segment: "state",
  },
  {
    title: "By Theme",
    items: byTheme,
    segment: "theme",
  },
  {
    title: "By Budget",
    items: byBudget,
    segment: "budget",
  },
  {
    title: "By Element",
    items: byElement,
    segment: "element",
  },
];

export default function RealWeddingsMegamenu() {
  return (
    <div className="w-[920px] bg-white text-gray-700 grid grid-cols-4 text-sm shadow-lg overflow-hidden">
      {columns.map((column, index) => (
        <div
          key={column.segment}
          className={`flex flex-col px-5 py-4 ${megamenuColumnBg(index)}`}
        >
          <p className="font-semibold text-main-dark mb-0.5">{column.title}</p>
          {column.items.map((item) => (
            <Link
              key={item.link}
              href={liveHref(`${basePath}/${column.segment}/${item.link}`)}
              className="hover:underline hover:text-main-dark"
            >
              <p className="mb-1">{item.name}</p>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
