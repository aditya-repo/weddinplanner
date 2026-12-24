"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { inviteLanguageName, inviteLanguageNative } from "@/lib/invite-links";

export type InviteLanguageCard = { language: string; path: string; thumbnailUrl: string };
type Props = { cards: InviteLanguageCard[]; current?: string };

/** Cards an arrow moves by. */
const STEP = 3;

/**
 * The same design in its other languages: a sideways row below the video on phones and
 * tablets, a vertical strip beside it from 1024px. The parent sets the strip's height.
 */
export default function InviteLanguages({ cards, current }: Props) {
  const [ref, embla] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    skipSnaps: true,
    startIndex: Math.max(0, cards.findIndex((c) => c.language === current)),
    breakpoints: { "(min-width: 1024px)": { axis: "y" } },
  });
  const [can, setCan] = useState({ prev: false, next: false });

  useEffect(() => {
    if (!embla) return;
    const update = () => setCan({ prev: embla.canScrollPrev(), next: embla.canScrollNext() });
    update();
    embla.on("select", update).on("reInit", update);
    return () => {
      embla.off("select", update).off("reInit", update);
    };
  }, [embla]);

  const arrow = (dir: "prev" | "next") => (
    <button
      type="button"
      aria-label={dir === "prev" ? "Previous languages" : "More languages"}
      disabled={!can[dir]}
      onClick={() => embla?.scrollTo(embla.selectedScrollSnap() + (dir === "prev" ? -STEP : STEP))}
      className={`absolute left-1/2 z-10 hidden h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-white text-main-dark shadow-md hover:bg-main-light disabled:invisible lg:flex ${
        dir === "prev" ? "top-1" : "bottom-1"
      }`}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" className={`h-4 w-4 ${dir === "prev" ? "rotate-180" : ""}`}>
        <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );

  return (
    <nav aria-label="This design in other languages" lang="en" className="relative lg:h-full">
      <div ref={ref} className="h-full overflow-hidden">
        <ul className="-ml-3 flex touch-pan-y lg:-mt-3 lg:ml-0 lg:h-[calc(100%+0.75rem)] lg:touch-pan-x lg:flex-col">
          {cards.map((card) => {
            const active = card.language === current;
            return (
              <li key={card.language} className="w-[84px] shrink-0 pl-3 lg:w-full lg:pl-0 lg:pt-3">
                <Link href={card.path} hrefLang={card.language} aria-current={active ? "page" : undefined} draggable={false} className="group block text-center">
                  <span className={`relative block aspect-[3/4] overflow-hidden rounded border-2 ${active ? "border-main-dark" : "border-transparent group-hover:border-main-dark/40"}`}>
                    <Image src={card.thumbnailUrl} alt="" fill sizes="72px" quality={60} draggable={false} className="object-cover object-[50%_30%]" />
                  </span>
                  <span lang={card.language} className={`mt-1 block text-xs leading-tight ${active ? "font-semibold text-main-dark" : "text-gray-800"}`}>
                    {inviteLanguageNative(card.language)}
                  </span>
                  {card.language !== "en" && <span className="block text-[11px] leading-tight text-gray-500">{inviteLanguageName(card.language)}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      {arrow("prev")}
      {arrow("next")}
    </nav>
  );
}
