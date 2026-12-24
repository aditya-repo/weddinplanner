import Link from "next/link";
import Image from "next/image";
import { comingSoonPath } from "@/lib/site-routes";

const category = [
  { name: "Sherwani or Suits", link: "/venues", color: "#f6b896", imgSrc: "/groom-suit.webp", imgAlt: "Sherwani or Suits" },
  { name: "Salons for Men", link: comingSoonPath("/salons-for-men"), color: "#d4bbd0", imgSrc: "/groom-salon.avif", imgAlt: "Salons for Men" },
  { name: "Horses on Hire", link: comingSoonPath("/horses-on-hire"), color: "#e5d3bd", imgSrc: "/groom-horse.webp", imgAlt: "Horses on Hire" },
  { name: "Bachelor Parties ", link: "/vendors", color: "#dfb2ad", imgSrc: "/groom-treat.avif", imgAlt: "Bachelor Parties" },
];

const GroomCard: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {category.map((item) => (
        <Link href={item.link} key={item.name}  >
        <div className=" flex flex-col items-center justify-center mb-3" >
          <div
            className="h-40 w-40 md:h-60 md:w-60 text-center"
          >
            <Image src={item.imgSrc} alt={item.imgAlt} width={400} height={200} className="rounded-lg shadow-lg" />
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