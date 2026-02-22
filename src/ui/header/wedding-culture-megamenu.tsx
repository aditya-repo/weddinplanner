"use client";

import Link from "next/link";

// Column 1: North & West India
const northWestStates = [
  { name: "Jammu and Kashmir", link: "jammu-kashmir" },
  { name: "Himachal Pradesh", link: "himachal-pradesh" },
  { name: "Punjab", link: "punjab" },
  { name: "Haryana", link: "haryana" },
  { name: "Uttarakhand", link: "uttarakhand" },
  { name: "Uttar Pradesh", link: "uttar-pradesh" },
  { name: "Rajasthan", link: "rajasthan" },
  { name: "Gujarat", link: "gujarat" },
  { name: "Maharashtra", link: "maharashtra" },
  { name: "Goa", link: "goa" },
];

// Column 2: East & North-East India
const eastNorthEastStates = [
  { name: "West Bengal", link: "west-bengal" },
  { name: "Bihar", link: "bihar" },
  { name: "Jharkhand", link: "jharkhand" },
  { name: "Odisha", link: "odisha" },
  { name: "Assam", link: "assam" },
  { name: "Meghalaya", link: "meghalaya" },
  { name: "Nagaland", link: "nagaland" },
  { name: "Manipur", link: "manipur" },
  { name: "Mizoram", link: "mizoram" },
  { name: "Tripura", link: "tripura" },
  { name: "Arunachal Pradesh", link: "arunachal-pradesh" },
  { name: "Sikkim", link: "sikkim" },
];

// Column 3: South India
const southStates = [
  { name: "Tamil Nadu", link: "tamil-nadu" },
  { name: "Kerala", link: "kerala" },
  { name: "Karnataka", link: "karnataka" },
  { name: "Andhra Pradesh", link: "andhra-pradesh" },
  { name: "Telangana", link: "telangana" },
];

// Fourth column: culture by religion (7 rows)
const religionColumn = [
  { name: "Hindu", link: "hindu" },
  { name: "Muslim", link: "muslim" },
  { name: "Christian", link: "christian" },
  { name: "Sikh", link: "sikh" },
  { name: "Jain", link: "jain" },
  { name: "Buddhist", link: "buddhist" },
  { name: "Parsi", link: "parsi" },
];

const basePath = "/culture";

export default function WeddingCultureMegamenu() {
  return (
    <div className="w-[820px] bg-white text-gray-700 grid grid-cols-4 gap-4 py-4 text-sm shadow-lg">
      {/* Column 1: North & West India */}
      <div className="flex flex-col pl-5">
        <p className="font-semibold text-main-dark mb-0.5">
          North & West India
        </p>
        {northWestStates.map((item) => (
          <Link
            key={item.link}
            href={`${basePath}/state/${item.link}`}
            className="hover:underline hover:text-main-dark"
          >
            <p className="mb-1">{item.name}</p>
          </Link>
        ))}
      </div>

      {/* Column 2: East & North-East India */}
      <div className="flex flex-col pl-5">
        <p className="font-semibold text-main-dark mb-0.5">
          East & North-East India
        </p>
        {eastNorthEastStates.map((item) => (
          <Link
            key={item.link}
            href={`${basePath}/state/${item.link}`}
            className="hover:underline hover:text-main-dark"
          >
            <p className="mb-1">{item.name}</p>
          </Link>
        ))}
      </div>

      {/* Column 3: South India */}
      <div className="flex flex-col pl-5">
        <p className="font-semibold text-main-dark mb-0.5">South India</p>
        {southStates.map((item) => (
          <Link
            key={item.link}
            href={`${basePath}/state/${item.link}`}
            className="hover:underline hover:text-main-dark"
          >
            <p className="mb-1">{item.name}</p>
          </Link>
        ))}
      </div>

      {/* Column 4: Culture by religion */}
      <div className="flex flex-col pl-5">
        <p className="font-semibold text-main-dark mb-1.5">
          Culture by Religion
        </p>
        {religionColumn.map((item) => (
          <Link
            key={item.link}
            href={`${basePath}/religion/${item.link}`}
            className="hover:underline hover:text-main-dark"
          >
            <p className="mb-1">{item.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
