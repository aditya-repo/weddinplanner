"use client";

import Image from "next/image";
import Link from "next/link";
import { megamenuColumnBg } from "./megamenu-column-bg";
import { KUNDLI_MATCHING_PATH, muhuratMonthHref, muhuratMonths2027, WEDDING_DATE_FINDER_PATH } from "@/lib/muhurat-links";
import { liveHref } from "@/lib/site-routes";

const byYear = [
  { name: "2026 Wedding Dates", link: "2026" },
  { name: "2027 Wedding Dates", link: "2027" },
  { name: "2028 Wedding Dates", link: "2028" },
];

const byRegion = [
  { name: "North Indian (Panchang-based) Muhurat", link: "north-indian-panchang" },
  { name: "South Indian Muhurat Dates", link: "south-indian" },
  { name: "Bengali Wedding Dates", link: "bengali" },
  { name: "Bihar/Mithila Panchang Dates", link: "bihar-mithila-panchang" },
  { name: "Gujarati Wedding Dates", link: "gujarati" },
  { name: "Marwari Wedding Dates", link: "marwari" },
];

const featuredContent = [
  {
    name: "2027 Wedding Dates",
    href: "/muhurat/2027",
    image: "/muhurat/muhurat-main.webp",
  },
  {
    name: "2026 Wedding Dates",
    href: "/muhurat/2026",
    image: "/muhurat/muhurat-2026-main.webp",
  },
];

const basePath = "/muhurat";

export default function MuhuratCalendarMegamenu() {
  return (
    <div className="w-[920px] bg-white text-gray-700 grid grid-cols-4 text-sm shadow-lg overflow-hidden">
      <div className={`flex flex-col px-5 py-4 ${megamenuColumnBg(0)}`}>
        <p className="font-semibold text-main-dark mb-0.5">By Year</p>
        {byYear.map((item) => (
          <Link
            key={item.link}
            href={liveHref(`${basePath}/${item.link}`)}
            className="hover:underline hover:text-main-dark"
          >
            <p className="mb-1">{item.name}</p>
          </Link>
        ))}
        <p className="font-semibold text-main-dark mt-3 mb-0.5">Free Tools</p>
        <Link href={KUNDLI_MATCHING_PATH} className="hover:underline hover:text-main-dark">
          <p className="mb-1">Kundli Matching</p>
        </Link>
        <Link href={WEDDING_DATE_FINDER_PATH} className="hover:underline hover:text-main-dark">
          <p className="mb-1">Wedding Date Finder</p>
        </Link>
      </div>

      <div className={`flex flex-col px-5 py-4 ${megamenuColumnBg(1)}`}>
        <p className="font-semibold text-main-dark mb-0.5">By Month (2027)</p>
        {muhuratMonths2027.map((item) => (
          <Link
            key={item.slug}
            href={muhuratMonthHref(2027, item.slug)}
            className="hover:underline hover:text-main-dark"
          >
            <p className="mb-1">{item.name}</p>
          </Link>
        ))}
      </div>

      <div className={`flex flex-col px-5 py-4 ${megamenuColumnBg(2)}`}>
        <p className="font-semibold text-main-dark mb-0.5">By Region/Tradition</p>
        {byRegion.map((item) => (
          <Link
            key={item.link}
            href={liveHref(`${basePath}/${item.link}`)}
            className="hover:underline hover:text-main-dark"
          >
            <p className="mb-1">{item.name}</p>
          </Link>
        ))}
      </div>

      <div className={`flex flex-col px-4 py-4 ${megamenuColumnBg(3)}`}>
        <p className="font-semibold text-main-dark mb-3">Featured</p>
        <div className="flex flex-col gap-3">
          {featuredContent.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group block overflow-hidden rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-md transition-shadow"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-200"
                  sizes="220px"
                />
              </div>
              <p className="bg-white px-2 py-2 text-center text-sm font-medium text-gray-800">
                {item.name}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
