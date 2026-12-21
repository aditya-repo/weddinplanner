"use client";

import Image from "next/image";
import Link from "next/link";
import { megamenuColumnBg } from "./megamenu-column-bg";
import { muhuratMonthHref } from "@/lib/muhurat-links";
import { liveHref } from "@/lib/site-routes";

const byYear = [
  { name: "2026 Wedding Dates", link: "2026" },
  { name: "2027 Wedding Dates", link: "2027" },
  { name: "2028 Wedding Dates", link: "2028" },
];

const months2026 = [
  { name: "January 2026 Muhurat Dates", link: "january" },
  { name: "February 2026 Muhurat Dates", link: "february" },
  { name: "March 2026 Muhurat Dates", link: "march" },
  { name: "April 2026 Muhurat Dates", link: "april" },
  { name: "May 2026 Muhurat Dates", link: "may" },
  { name: "June 2026 Muhurat Dates", link: "june" },
  { name: "July 2026 Muhurat Dates", link: "july" },
  { name: "August 2026 Muhurat Dates", link: "august" },
  { name: "September 2026 Muhurat Dates", link: "september" },
  { name: "October 2026 Muhurat Dates", link: "october" },
  { name: "November 2026 Muhurat Dates", link: "november" },
  { name: "December 2026 Muhurat Dates", link: "december" },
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
    name: "2026 Wedding Dates",
    href: "/muhurat/2026",
    image: "/muhurat/muhurat-2026-main.webp",
  },
  {
    name: "November 2026 Muhurat",
    href: "/muhurat/2026/november",
    image: "/muhurat/muhurat-nov-main.webp",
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
      </div>

      <div className={`flex flex-col px-5 py-4 ${megamenuColumnBg(1)}`}>
        <p className="font-semibold text-main-dark mb-0.5">By Month (2026)</p>
        {months2026.map((item) => (
          <Link
            key={item.link}
            href={muhuratMonthHref(2026, item.link)}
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
