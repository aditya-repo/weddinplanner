"use client";

import Link from "next/link";
import Image from "next/image";

const venueTypes = [
  { name: "Banquet Halls", link: "banquet-halls" },
  { name: "Marriage Garden / Lawns", link: "marriage-garden-lawns" },
  { name: "Wedding Resorts", link: "wedding-resorts" },
  { name: "Small Function / Party Halls", link: "small-function-party-halls" },
  { name: "Destination Wedding Venues", link: "destination-wedding-venues" },
  { name: "Kalyana Mandapams", link: "kalyana-mandapams" },
  { name: "4 Star & Above Hotels", link: "4-star-above-hotels" },
  { name: "5 Star Luxury Hotels", link: "5-star-luxury-hotels" },
  { name: "Wedding Farmhouses", link: "wedding-farmhouses" },
];

const topCities = [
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
];

const featuredVenues = [
  {
    name: "Goa",
    link: "goa",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80",
  },
  {
    name: "Jaipur",
    link: "jaipur",
    image:
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&q=80",
  },
  {
    name: "Udaipur",
    link: "udaipur",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80",
  },
  {
    name: "Jodhpur",
    link: "jodhpur",
    image:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=400&q=80",
  },
];

export default function VenuesMegamenu() {
  return (
    <div className="w-[820px] bg-white text-gray-700 grid grid-cols-[1fr_0.7fr_1.8fr] gap-4 py-4 text-sm shadow-lg">
      {/* Column 1: Venue Type */}
      <div className="flex flex-col pl-5">
        <p className="font-semibold text-main-dark mb-1.5">Venue Type</p>
        {venueTypes.map((item) => (
          <Link
            key={item.link}
            href={`/venues/${item.link}`}
            className="hover:underline hover:text-main-dark"
          >
            <p className="mb-2.5">{item.name}</p>
          </Link>
        ))}
      </div>

      {/* Column 2: Top Cities */}
      <div className="flex flex-col pl-5">
        <p className="font-semibold text-main-dark mb-1.5">Top Cities</p>
        {topCities.map((item) => (
          <Link
            key={item.link}
            href={`/venues/${item.link}`}
            className="hover:underline hover:text-main-dark"
          >
            <p className="mb-2.5">{item.name}</p>
          </Link>
        ))}
      </div>

      {/* Column 3: Featured Venues - 2-column card grid */}
      <div className="flex flex-col pr-4">
        <p className="font-semibold text-main-dark mb-3 pl-1">
          Featured Venues
        </p>
        <div className="grid grid-cols-2 gap-4">
          {featuredVenues.map((venue) => (
            <Link
              key={venue.link}
              href={`/venues/${venue.link}`}
              className="group block rounded-lg overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-md transition-shadow"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-lg">
                <Image
                  src={venue.image}
                  alt={venue.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-200"
                  sizes="(max-width: 400px) 50vw, 180px"
                />
              </div>
              <p className="text-center py-2 text-gray-800 font-medium text-sm bg-white rounded-b-lg">
                {venue.name}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
