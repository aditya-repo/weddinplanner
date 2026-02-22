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
          { name: "Resort", link: "wedding-venues" },
          { name: "Banquet Hall", link: "banquet-hall" },
        ]
      },
      {
        type: "City Type",
        data: [
          { name: "New Delhi", link: "new-delhi" },
          { name: "Patna", link: "patna" },
        ]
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
          { name: "Photographer", link: "photographers" },
          { name: "Pre Wedding", link: "photographers" },
        ]
      },
      {
        type: "Planning Decors",
        data: [
          { name: "Decorators", link: "decorators" },
          { name: "Wedding Planner", link: "wedding-planners" },
        ]
      },
      {
        type: "Food Catering",
        data: [
          { name: "Catering Service", link: "catering-services" },
          { name: "Cakes", link: "cakes" },
          { name: "Bartenders", link: "bartenders" },
        ]
      },
      {
        type: "Makeup Artists",
        data: [
          { name: "Bridal Makeup", link: "bridal-makeup" },
          { name: "Family Makeup", link: "family-makeup" },
          { name: "Bridal Mehendi", link: "bridal-mehendi" },
        ]
      },
    ],
  },
  {
    name: "Trends",
    link: "#"
  },
  {
    name: "Wedding Collection",
    link: "#"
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
}

const Navbar = ({ blogMegamenu }: NavbarProps) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);


  return (
    <div className="relative">
      <ul className="flex">
        {menuItems.map((item, index) => (
          <li
            key={index}
            className="group hover:border-b-3 py-4 px-1 md:px-3 lg:px-5"
            onMouseEnter={() => setHoveredItem(item.name)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <Link href={`/${item.link.trim().toLowerCase()}`} title={item.name}>
              {item.name}
            </Link>

            {hoveredItem === item.name && (
              <div className="absolute left-0 top-full z-100">
                {item.name === "Blogs" && blogMegamenu ? (
                  blogMegamenu
                ) : (
                  <NavbarBoard data={item.props} />
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};


const NavbarBoard: React.FC<{ data?: MenuItemProps[] }> = ({ data }) => {
  return (
    <div className="w-[820px] bg-white text-gray-700 grid grid-cols-4 gap-4 py-4">
      {data ? (
        data.map((item, index) => (
          <div key={index} className="flex flex-col pl-5">
            <p className="font-semibold text-main-dark mb-1.5">{item.type}</p>
            {item.data.map((subItem, subIndex) => (
              <Link
                key={subIndex}
                href={subItem.link}
                className="hover:underline hover:text-main-dark"
              >
                <p className="mb-2.5">{subItem.name}</p>
              </Link>
            ))}
          </div>
        ))
      ) : (
        <p className="text-gray-600 ps-5">No data available</p>
      )}
    </div>
  );
};

export default Navbar;
