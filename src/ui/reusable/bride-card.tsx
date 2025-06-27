import Link from "next/link";
import Image from "next/image";

const category = [
  { name: "Bridal Wear", link: "/vendor/bridal-makeup", color: "#f6b896", imgSrc: "/bridal-wear.webp", imgAlt: "Bridal Wear" },
  { name: "Weding Jewellery", link: "/vendor/mehandi", color: "#d4bbd0", imgSrc: "/bridal-jewellery.avif", imgAlt: "Wedding Jewellery" },
  { name: "Bridal Makeup Artists", link: "/vendor/bridal-makeup", color: "#e5d3bd", imgSrc: "/bridal-makeup.webp", imgAlt: "Bridal Makeup Artists" },
  { name: "Bridal Mehandi Artists", link: "/vendor/mehandi", color: "#dfb2ad", imgSrc: "/bridal-mehandi.webp", imgAlt: "Bridal Mehandi Artists" },
];

const BrideCard: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {category.map((item) => (
        <Link key={item.name} href={item.link}>
          <div
            className=" flex flex-col items-center justify-center mb-3" >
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

export default BrideCard;
