import Link from "next/link";
import Image from "next/image";

const category = [
  { name: "Bridal Wear", link: "/venues", color: "#f6b896" , imgSrc: "/bridal-wear.webp", imgAlt: "Bridal Wear" },
  { name: "Weding Jewellery", link: "/photographers", color: "#d4bbd0" , imgSrc: "/bridal-jewellery.avif", imgAlt: "Wedding Jewellery" },
  { name: "Bridal Makeup Artists", link: "/bridal-makeup", color: "#e5d3bd" , imgSrc: "/bridal-makeup.webp", imgAlt: "Bridal Makeup Artists" },
  { name: "Bridal Mehandi Artists", link: "/vendors", color: "#dfb2ad" , imgSrc: "/bridal-mehandi.webp", imgAlt: "Bridal Mehandi Artists" },
];

  /**
   * Component to display a card for each of the four categories of the bride (Bridal Wear, Wedding Jewellery, Bridal Makeup Artists, Bridal Mehandi Artists).
   * @returns A JSX element containing a grid of four cards, each with a background color and a link to the corresponding page.
   */
const BrideCard: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {category.map((item) => (
        <div
          key={item.name} className=" flex flex-col items-center justify-center mb-3" >
          <div
            className="h-40 w-40 md:h-60 md:w-60 text-center"
            
          >
            <Image src={item.imgSrc} alt={item.imgAlt} width={400} height={200} className="rounded-lg shadow-lg" />
          </div>

            <Link href={item.link} className="text-gray-700 md:text-lg text-xs mt-2.5 flex justify-center font-semibold">
              <h4>{item.name}</h4>
            </Link>
        </div>
      ))}
    </div>
  );
};

export default BrideCard;
