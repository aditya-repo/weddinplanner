"use client";

import { useState, ReactNode } from "react";
import Link from "next/link";

// Define interface for props
interface MenuItemProps {
  type: string;
  data: { name: string; link: string }[];
}

const menuItems: { name: string; link: string; props?: MenuItemProps[] }[] = [
  {
    name: "Venues",
    link: "venues",
    props: [
      {
        type: "Venue Type",
        data: [
          { name: "Banquet Halls", link: "banquet-halls" },
          { name: "Marriage Garden / Lawns", link: "marriage-garden-lawns" },
          { name: "Wedding Resorts", link: "wedding-resorts" },
          {
            name: "Small Function / Party Halls",
            link: "small-function-party-halls",
          },
          {
            name: "Destination Wedding Venues",
            link: "destination-wedding-venues",
          },
          { name: "Kalyana Mandapams", link: "kalyana-mandapams" },
          { name: "4 Star & Above Hotels", link: "4-star-above-hotels" },
          { name: "5 Star Luxury Hotels", link: "5-star-luxury-hotels" },
          { name: "Wedding Farmhouses", link: "wedding-farmhouses" },
        ],
      },
      {
        type: "Top Cities",
        data: [
          { name: "Delhi NCR", link: "delhi-ncr" },
          { name: "Mumbai", link: "mumbai" },
          { name: "Bangalore", link: "bangalore" },
          { name: "Hyderabad", link: "hyderabad" },
          { name: "Chennai", link: "chennai" },
          { name: "Pune", link: "pune" },
          { name: "Jaipur", link: "jaipur" },
          { name: "Kolkata", link: "kolkata" },
          { name: "Patna", link: "patna" },
          { name: "Chandigarh", link: "chandigarh" },
        ],
      },
    ],
  },
  {
    name: "Vendors",
    link: "vendors",
    props: [
      {
        type: "Photographers",
        data: [
          { name: "Photographers", link: "photographers" },
          {
            name: "Pre Wedding Shoot",
            link: "pre-wedding-photographers",
          },
          {
            name: "Cinematographers",
            link: "cinematographers",
          },
        ],
      },
      {
        type: "Makeup",
        data: [
          { name: "Bridal Makeup Artists", link: "bridal-makeup" },
          { name: "Family Makeup", link: "family-makeup" },
          { name: "Mehendi Artists", link: "mehendi-artists" },
        ],
      },
      {
        type: "Planning & Decor",
        data: [
          { name: "Wedding Planners", link: "wedding-planners" },
          { name: "Decorators", link: "decorators" },
          { name: "Virtual Planning", link: "virtual-planning" },
        ],
      },
      {
        type: "Music & Dance",
        data: [
          { name: "DJs", link: "djs" },
          { name: "Sangeet Choreographer", link: "sangeet-choreographer" },
          { name: "Wedding Entertainment", link: "wedding-entertainment" },
        ],
      },
      {
        type: "Food",
        data: [
          { name: "Catering Services", link: "catering-services" },
          { name: "Cake", link: "cakes" },
          { name: "Chaat & Food Stalls", link: "chaat-food-stalls" },
          { name: "Bartenders", link: "bartenders" },
          { name: "View All Food", link: "food" },
        ],
      },
      {
        type: "Pandits",
        data: [{ name: "Wedding Pandits", link: "wedding-pandits" }],
      },
      {
        type: "Bridal Grooming",
        data: [{ name: "Beauty and Wellness", link: "beauty-wellness" }],
      },
    ],
  },
  {
    name: "Wedding Culture",
    link: "#",
  },
  {
    name: "Blogs",
    link: "blog",
  },
  {
    name: "E-invites",
    link: "#",
  },
];

interface NavbarProps {
  blogMegamenu?: ReactNode;
  venuesMegamenu?: ReactNode;
  weddingCultureMegamenu?: ReactNode;
  eInvitesMegamenu?: ReactNode;
}

const Navbar = ({
  blogMegamenu,
  venuesMegamenu,
  weddingCultureMegamenu,
  eInvitesMegamenu,
}: NavbarProps) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const isMegamenuOpen = hoveredItem !== null;

  return (
    <>
      {/* Drop shadow overlay on body when any megamenu is open */}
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
                  {item.name === "Blogs" && blogMegamenu ? (
                    blogMegamenu
                  ) : item.name === "Venues" && venuesMegamenu ? (
                    venuesMegamenu
                  ) : item.name === "Wedding Culture" &&
                    weddingCultureMegamenu ? (
                    weddingCultureMegamenu
                  ) : item.name === "E-invites" && eInvitesMegamenu ? (
                    eInvitesMegamenu
                  ) : (
                    <NavbarBoard data={item.props} />
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const NavbarBoard: React.FC<{ data?: MenuItemProps[] }> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="w-[820px] bg-white text-gray-700 py-4 px-4 text-sm shadow-lg">
        <p className="text-gray-600 ps-5">No data available</p>
      </div>
    );
  }

  // Two sections per column, then next column: col1 = [0,1], col2 = [2,3], col3 = [4,5], col4 = [6,7]
  const columns: MenuItemProps[][] = [];
  for (let i = 0; i < data.length; i += 2) {
    columns.push(data.slice(i, i + 2));
  }

  return (
    <div className="w-[820px] bg-white text-gray-700 flex gap-6 py-4 px-4 text-sm shadow-lg">
      {columns.map((columnSections, colIndex) => (
        <div key={colIndex} className="flex flex-col gap-4 min-w-0 flex-1">
          {columnSections.map((item, index) => (
            <div key={`${colIndex}-${index}`} className="flex flex-col pl-5">
              <p className="font-semibold text-main-dark mb-1">{item.type}</p>
              {item.data.map((subItem, subIndex) => (
                <Link
                  key={subIndex}
                  href={subItem.link}
                  className="hover:underline hover:text-main-dark"
                >
                  <p className="mb-1">{subItem.name}</p>
                </Link>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Navbar;
