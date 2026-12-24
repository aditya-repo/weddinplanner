import Link from "next/link";
import Image from "next/image"
import ComingSoonBadge from "@/ui/vendors/coming-soon-badge";
import { VENDORS_PATH, vendorCategories } from "@/lib/vendor-categories";

type CatalogCard = { name: string; link: string; color: string; imgSrc: string; live: boolean };

const OTHER = { name: "Other Vendors + ", link: VENDORS_PATH, color: "#dfb2ad", imgSrc: "https://cdn.weddinplanner.com/blogs/1798098834167-home-vendor-other.webp" };

/**
 * Category cards. The home page shows five and "Other Vendors"; the vendors page shows all six.
 * A card is marked "Coming Soon" until its category has a verified vendor.
 */
const VendorCatalog: React.FC<{ liveSlugs: string[]; showAll?: boolean }> = ({ liveSlugs, showAll = false }) => {
  const cards: CatalogCard[] = vendorCategories.map((c) => ({
    name: c.name,
    link: c.path,
    color: c.color,
    imgSrc: c.image,
    live: liveSlugs.includes(c.slug),
  }));
  const category = showAll ? cards : [...cards.slice(0, 5), { ...OTHER, live: liveSlugs.length > 0 }];
  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
      {category.map((item) => (
        <Link href={item.link} key={item.name}  >
        <div
         className=" flex flex-col items-center justify-center mb-3" >
          <div
            className="relative h-24 w-24 md:h-40 md:w-40 rounded-full text-center"
            style={{ backgroundColor: item.color }}
          >
            <Image src={item.imgSrc} alt={item.name.trim()} width={400} height={400} sizes="(min-width: 768px) 160px, 96px" className="rounded-full shadow-lg" />
            {!item.live && <ComingSoonBadge />}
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

export default VendorCatalog;
