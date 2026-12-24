import Link from "next/link";
import Image from "next/image";
import { comingSoonPath } from "@/lib/site-routes";
import ComingSoonBadge from "@/ui/vendors/coming-soon-badge";

const category = [
  { name: "Bridal Wear", link: comingSoonPath("/bridal-wear"), color: "#f6b896", imgSrc: "https://cdn.weddinplanner.com/blogs/1798098834167-home-bride-wear.webp", imgAlt: "Bridal Wear" },
  { name: "Wedding Jewellery", link: comingSoonPath("/wedding-jewellery"), color: "#d4bbd0", imgSrc: "https://cdn.weddinplanner.com/blogs/1798098834167-home-bride-jewellery.webp", imgAlt: "Wedding Jewellery" },
  { name: "Bridal Makeup Artists", link: "/vendor/bridal-makeup", slug: "bridal-makeup", color: "#e5d3bd", imgSrc: "https://cdn.weddinplanner.com/blogs/1798098834167-home-bride-makeup.webp", imgAlt: "Bridal Makeup Artists" },
  { name: "Bridal Mehandi Artists", link: "/vendor/mehandi", slug: "mehandi", color: "#dfb2ad", imgSrc: "https://cdn.weddinplanner.com/blogs/1798098834167-home-bride-mehndi.webp", imgAlt: "Bridal Mehandi Artists" },
];

/** Cards without a vendor category of their own stay "Coming Soon". */
const BrideCard: React.FC<{ liveSlugs: string[] }> = ({ liveSlugs }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {category.map((item) => (
        <Link key={item.name} href={item.link}>
          <div
            className=" flex flex-col items-center justify-center mb-3" >
            <div
              className="relative h-40 w-40 md:h-60 md:w-60 text-center"
            >
              <Image src={item.imgSrc} alt={item.imgAlt} width={400} height={400} sizes="(min-width: 768px) 240px, 160px" className="rounded-lg shadow-lg" />
              {!(item.slug && liveSlugs.includes(item.slug)) && <ComingSoonBadge />}
            </div>
            <div className="text-gray-700 md:text-lg text-xs mt-2.5 flex justify-center font-semibold">
              <h4>{item.name}</h4>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default BrideCard;
