"use client"; // Ensures it runs in the client side in Next.js

import {
  faAngleDown,
  faCamera,
  faCameraRetro,
  faGem,
  // faGifts,
  // faHome,
  // faHotel,
  faList,
  faMale,
  // faMapMarkerAlt,
  // faMusic,
  faPaintBrush,
  faPalette,
  faPenFancy,
  // faPray,
  // faShirt,
  faSpa,
  faTshirt,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

const sidebarMenu = [
  {
    title: "By Type",
    icon: faList, // replace with appropriate icon
    children: [
      { name: "Banquet Halls", link: "/venues/banquet-halls" },
      { name: "Marriage Garden / Lawns", link: "/venues/marriage-garden-lawns" },
      { name: "Wedding Resorts", link: "/venues/wedding-resorts" },
      { name: "Small Function / Party Halls", link: "/venues/small-function-party-halls" },
      { name: "Destination Wedding Venues", link: "/venues/destination-wedding-venues" },
      { name: "Kalyana Mandapams", link: "/venues/kalyana-mandapams" },
      { name: "4 Star & Above Wedding Hotels", link: "/venues/4-star-above-wedding-hotels" },
      { name: "View all Venues", link: "/venues" },
    ],
  },
  // {
  //   title: "By City",
  //   icon: faMapMarkerAlt,
  //   children: [
  //     { name: "Mumbai", link: "/city/mumbai" },
  //     { name: "Bangalore", link: "/city/bangalore" },
  //     { name: "Pune", link: "/city/pune" },
  //     { name: "Kolkata", link: "/city/kolkata" },
  //     { name: "Jaipur", link: "/city/jaipur" },
  //     { name: "Lucknow", link: "/city/lucknow" },
  //     { name: "Hyderabad", link: "/city/hyderabad" },
  //     { name: "More", link: "/city" },
  //   ],
  // },
  // {
  //   title: "Destination Wedding Venues",
  //   icon: faHotel,
  //   children: [
  //     { name: "Goa", link: "/destinations/goa" },
  //     { name: "Jaipur", link: "/destinations/jaipur" },
  //     { name: "Udaipur", link: "/destinations/udaipur" },
  //     { name: "Jodhpur", link: "/destinations/jodhpur" },
  //     { name: "Thailand", link: "/destinations/thailand" },
  //     { name: "Jim Corbett", link: "/destinations/jim-corbett" },
  //   ],
  // },
  {
    title: "Photographers",
    icon: faCameraRetro,
    children: [
      { name: "Photographers", link: "/photographers" },
    ],
  },
  {
    title: "Makeup",
    icon: faPalette,
    children: [
      { name: "Bridal Makeup", link: "/makeup/bridal-makeup" },
      { name: "Family Makeup", link: "/makeup/family-makeup" },
    ],
  },
  {
    title: "Pre Wedding Shoot",
    icon: faCamera,
    children: [
      { name: "Pre Wedding Shoot Locations", link: "/pre-wedding/locations" },
      { name: "Pre Wedding Photographers", link: "/pre-wedding/photographers" },
    ],
  },
  {
    title: "Planning & Decor",
    icon: faPaintBrush,
    children: [
      { name: "Wedding Planners", link: "/planners" },
      { name: "Decorators", link: "/decorators" },
    ],
  },
  {
    title: "Bridal Wear",
    icon: faTshirt,
    children: [
      { name: "Bridal Lehengas", link: "/bridal-wear/lehenga" },
      { name: "Kanjeevaram / Silk Sarees", link: "/bridal-wear/kanjeevaram-sarees" },
      { name: "Cocktail Gowns", link: "/bridal-wear/cocktail-gowns" },
      { name: "Trousseau Sarees", link: "/bridal-wear/trousseau-sarees" },
      { name: "Bridal Lehenga on Rent", link: "/bridal-wear/lehenga-rent" },
      { name: "View All Bridal Wear", link: "/bridal-wear" },
    ],
  },
  {
    title: "Groom Wear",
    icon: faMale,
    children: [
      { name: "Sherwani", link: "/groom-wear/sherwani" },
      { name: "Wedding Suits / Tuxes", link: "/groom-wear/suits-tuxes" },
      { name: "Sherwani On Rent", link: "/groom-wear/sherwani-rent" },
    ],
  },
  {
    title: "Mehndi",
    icon: faPenFancy,
    children: [
      { name: "Mehendi Artist", link: "/mehndi/artist" },
    ],
  },
  {
    title: "Jewellery & Accessories",
    icon: faGem,
    children: [
      { name: "Jewellery", link: "/jewellery" },
      { name: "Flower Jewellery", link: "/jewellery/flower" },
      { name: "Bridal Jewellery on Rent", link: "/jewellery/rent" },
      { name: "Accessories", link: "/accessories" },
      { name: "View All Jewellery & Accessories", link: "/jewellery" },
    ],
  },
  // {
  //   title: "Invites & Gifts",
  //   icon: faGifts,
  //   children: [
  //     { name: "Invitations", link: "/invites/invitations" },
  //     { name: "Favors", link: "/invites/favors" },
  //     { name: "Trousseau Packers", link: "/invites/trousseau-packers" },
  //     { name: "Invitation Gifts", link: "/invites/gifts" },
  //     { name: "Mehndi Favors", link: "/invites/mehndi-favors" },
  //     { name: "View All Invites & Gifts", link: "/invites" },
  //   ],
  // },
  // {
  //   title: "Music & Dance",
  //   icon: faMusic,
  //   children: [
  //     { name: "DJs", link: "/music/djs" },
  //     { name: "Sangeet Choreographer", link: "/music/sangeet-choreographer" },
  //     { name: "Wedding Entertainment", link: "/music/entertainment" },
  //   ],
  // },
  {
    title: "Food",
    icon: faUtensils,
    children: [
      { name: "Catering Services", link: "/food/catering-services" },
      { name: "Cake", link: "/food/cake" },
      { name: "Chaat & Food Stalls", link: "/food/chaat-food-stalls" },
      { name: "Bartenders", link: "/food/bartenders" },
      { name: "View All Food", link: "/food" },
    ],
  },
  // {
  //   title: "Pandits",
  //   icon: faPray,
  //   children: [
  //     { name: "Wedding Pandits", link: "/pandits" },
  //   ],
  // },
  {
    title: "Bridal Grooming",
    icon: faSpa,
    children: [
      { name: "Beauty and Wellness", link: "/grooming/beauty-wellness" },
    ],
  },
  // {
  //   title: "Outfit",
  //   icon: faShirt,
  //   children: [
  //     { name: "Bridal Lehenga", link: "/outfit/bridal-lehenga" },
  //     { name: "Wedding Sarees", link: "/outfit/wedding-sarees" },
  //     { name: "Engagement", link: "/outfit/engagement" },
  //     { name: "Mehndi", link: "/outfit/mehndi" },
  //     { name: "Blouse Designs", link: "/outfit/blouse-designs" },
  //     { name: "More", link: "/outfit" },
  //   ],
  // },
];



const MobileNavBar: React.FC = () => {
  return (
    <div className="bg-white text-gray-600 text-sm peer-checked/menu:block z-100 overflow-y-auto">
      <div className="flex gap-2 py-4 px-6 items-center border-b border-gray-200">
        <div className="w-8 h-8 bg-gray-400 rounded-full"></div>
        <div className="font-semibold">Signup / Signin</div>
      </div>

      <div className="pt-2 pb-2 px-6">
        <div className="font-semibold">Wedding Categories</div>
      </div>

      {sidebarMenu.map((menu, index) => (
        <details className="group" key={index}>
          <summary className="flex justify-between items-center py-2 px-4 cursor-pointer list-none">
            <div className="flex gap-2 items-center">
              <div className="w-8 h-8 flex items-center justify-center">
                <FontAwesomeIcon icon={menu.icon} className="w-5" />
              </div>
              <div className="font-semibold">{menu.title}</div>
            </div>
            <FontAwesomeIcon
              icon={faAngleDown}
              className="w-4 transition-transform duration-200 group-open:rotate-180"
            />
          </summary>

          <div className="pl-14 space-y-2 border-l border-gray-300">
            {menu.children.map((child, childIndex) => (
              <Link
                key={childIndex}
                href={child.link}
                className="block cursor-pointer hover:text-gray-900 py-0.5"
              >
                {child.name}
              </Link>
            ))}
          </div>
        </details>
      ))}

      <div className="pt-2 pb-2 px-6">
        <div className="font-semibold text-main-dark">Trends & Styles</div>
      </div>
      <div className="pt-2 pb-2 px-6">
        <div className="font-semibold text-main-dark">E-Invites</div>
      </div>
      <div className="pt-2 pb-2 px-6">
        <div className="font-semibold text-main-dark">Wedding Top Collection</div>
      </div>

      <div className="pt-3 pb-2 px-6">
        <Link href="/blog" className="font-semibold text-main-dark block">
          Blogs
        </Link>
      </div>
    </div>
  );
};

export default MobileNavBar;
