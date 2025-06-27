import Link from "next/link";
import Image from "next/image"

const category = [
  { name: "Banquet & Halls", link: "/venues", color: "#f6b896", imgSrc: "/pop-search/banquet.webp", imgAlt: "Banquet & Halls" },
  { name: "Photographers", link: "/vendor/photographers", color: "#d4bbd0", imgSrc: "/pop-search/photographer.avif", imgAlt: "Photographers" },
  { name: "Planning & Decors", link: "/vendor/planning-decors", color: "#f2d8d4", imgSrc: "/pop-search/decor.avif", imgAlt: "Planning & Decors" },
  { name: "Makeup & Bridal", link: "/vendor/bridal-makeup", color: "#e5d3bd", imgSrc: "/bridal-makeup.webp", imgAlt: "Makeup & Bridal" },
  { name: "Food & Catering", link: "/vendor/food-catering", color: "#d8dffc", imgSrc: "/pop-search/catering.avif", imgAlt: "Food & Catering" },
  { name: "Other Vendors + ", link: "/venues", color: "#dfb2ad", imgSrc: "/pop-search/other.avif", imgAlt: "Other Vendors +" },
];

const VendorCatalog: React.FC = () => {
  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
      {category.map((item) => (
        <Link href={item.link} key={item.name}  >
        <div
         className=" flex flex-col items-center justify-center mb-3" >
          <div
            className="h-24 w-24 md:h-40 md:w-40 rounded-full text-center"
            style={{ backgroundColor: item.color }}
          >
            <Image src={item.imgSrc} alt={item.imgAlt} width={400} height={200} className="rounded-full shadow-lg" />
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
