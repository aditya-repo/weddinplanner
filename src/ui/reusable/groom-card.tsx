import Link from "next/link";
import Image from "next/image";
import { comingSoonPath } from "@/lib/site-routes";
import ComingSoonBadge from "@/ui/vendors/coming-soon-badge";

const category = [
  { name: "Sherwani or Suits", link: comingSoonPath("/groom-wear"), color: "#f6b896", imgSrc: "https://cdn.weddinplanner.com/blogs/1798098834167-home-groom-sherwani.webp", imgAlt: "Sherwani or Suits" },
  { name: "Salons for Men", link: comingSoonPath("/salons-for-men"), color: "#d4bbd0", imgSrc: "https://cdn.weddinplanner.com/blogs/1798098834167-home-groom-salon.webp", imgAlt: "Salons for Men" },
  { name: "Horses on Hire", link: comingSoonPath("/horses-on-hire"), color: "#e5d3bd", imgSrc: "https://cdn.weddinplanner.com/blogs/1798098834167-home-groom-horse.webp", imgAlt: "Horses on Hire" },
  { name: "Bachelor Parties ", link: comingSoonPath("/bachelor-parties"), color: "#dfb2ad", imgSrc: "https://cdn.weddinplanner.com/blogs/1798098834167-home-groom-party.webp", imgAlt: "Bachelor Parties" },
];

const GroomCard: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {category.map((item) => (
        <Link href={item.link} key={item.name}  >
        <div className=" flex flex-col items-center justify-center mb-3" >
          <div
            className="relative h-40 w-40 md:h-60 md:w-60 text-center"
          >
            <Image src={item.imgSrc} alt={item.imgAlt} width={400} height={400} sizes="(min-width: 768px) 240px, 160px" className="rounded-lg shadow-lg" />
            <ComingSoonBadge />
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

export default GroomCard;