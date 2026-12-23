"use client";

import { Children, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";

/** Swipe on phones, drag or arrows on desktop. Same carousel library as the home page. */
export default function InviteCarousel({ label, children }: { label: string; children: React.ReactNode }) {
  const [ref, embla] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", slidesToScroll: "auto" });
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
      aria-label={dir === "prev" ? `Previous ${label}` : `Next ${label}`}
      disabled={!can[dir]}
      onClick={() => (dir === "prev" ? embla?.scrollPrev() : embla?.scrollNext())}
      className={`absolute top-[38%] z-10 hidden h-10 w-10 items-center justify-center rounded-full bg-white text-main-dark shadow-md transition hover:bg-main-light disabled:invisible md:flex ${
        dir === "prev" ? "-left-3" : "-right-3"
      }`}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" className={`h-5 w-5 ${dir === "prev" ? "rotate-90" : "-rotate-90"}`}>
        <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );

  return (
    <div className="relative">
      <div ref={ref} className="overflow-hidden">
        <ul className="-ml-4 flex touch-pan-y md:-ml-5">
          {Children.map(children, (child) => (
            <li className="min-w-0 shrink-0 basis-[62%] pl-4 sm:basis-[36%] md:pl-5 lg:basis-[23.5%]">{child}</li>
          ))}
        </ul>
      </div>
      {arrow("prev")}
      {arrow("next")}
    </div>
  );
}
