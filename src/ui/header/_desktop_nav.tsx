"use client";

import { useState, ReactNode } from "react";
import Link from "next/link";

const menuItems: { name: string; link: string }[] = [
  {
    name: "Muhurat & Calendar",
    link: "muhurat",
  },
  {
    name: "Wedding Culture",
    link: "wedding-culture",
  },
  {
    name: "Trending",
    link: "coming-soon/wedding-trends",
  },
  {
    name: "Shopping Guide",
    link: "shopping-guide",
  },
  {
    name: "Blogs",
    link: "blog",
  },
];

interface NavbarProps {
  blogMegamenu?: ReactNode;
  weddingCultureMegamenu?: ReactNode;
  muhuratCalendarMegamenu?: ReactNode;
  realWeddingsMegamenu?: ReactNode;
  shoppingGuideMegamenu?: ReactNode;
}

const Navbar = ({
  blogMegamenu,
  weddingCultureMegamenu,
  muhuratCalendarMegamenu,
  realWeddingsMegamenu,
  shoppingGuideMegamenu,
}: NavbarProps) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const isMegamenuOpen = hoveredItem !== null;

  return (
    <>
      {isMegamenuOpen && (
        <div
          className="fixed inset-x-0 bottom-0 top-[98px] z-30 bg-black/30 pointer-events-none"
          aria-hidden
        />
      )}
      <div className="relative">
        <ul className="flex">
          {menuItems.map((item, index) => (
            <li
              key={index}
              className="group hover:border-b-3 py-4 px-1 md:px-3 lg:px-5"
              onMouseEnter={() => setHoveredItem(item.name)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <Link
                href={`/${item.link.trim().toLowerCase()}`}
                title={item.name}
              >
                {item.name}
              </Link>

              {hoveredItem === item.name && (
                <div className="absolute left-0 top-full z-50">
                  {item.name === "Blogs" && blogMegamenu
                    ? blogMegamenu
                    : item.name === "Wedding Culture" && weddingCultureMegamenu
                      ? weddingCultureMegamenu
                      : item.name === "Muhurat & Calendar" &&
                          muhuratCalendarMegamenu
                        ? muhuratCalendarMegamenu
                        : item.name === "Trending" && realWeddingsMegamenu
                          ? realWeddingsMegamenu
                          : item.name === "Shopping Guide" &&
                              shoppingGuideMegamenu
                            ? shoppingGuideMegamenu
                            : null}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Navbar;
