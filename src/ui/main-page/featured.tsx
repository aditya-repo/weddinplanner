import Image from "next/image"
import Link from "next/link"


const featvendor: IFeaturedVendor[] = [
  {
    name: "Panaas Entertainment",
    description: "Wedding Planner, Borawali",
    pricing: "Rs. 3,70,000 onwards",
    link: "/vendor/planning-decors/panaas-entertainment",
    imgSrc: "/feat-vendor/planner.avif",
    imgAlt: "Bridal Mehandi Artists",
  },
  {
    name: "Bhakti Events & Decorators",
    description: "Wedding Planner, Central Area",
    pricing: "Rs. 2,20,000 onwards",
    link: "/vendor/planning-decors/bhakti-events-and-decorators",
    imgSrc: "/feat-vendor/venue2.avif",
    imgAlt: "Bridal Mehandi Artists",
  },
  {
    name: "Bridal Makeup Artists",
    description: "Bridal Makeup Artists, Electronic City",
    pricing: "Rs. 20,000 onwards",
    link: "vendor/bridal-makeup/bridal-makeup-artists",
    imgSrc: "/feat-vendor/makeup.avif",
    imgAlt: "Bridal Makeup Artists",
  },
  {
    name: "Amaltas Couture",
    description: "Bridal Wear, Houz Khas",
    pricing: "60,000 - 3,00,000",
    link: "/vendor/bridal-makeup/amaltas-couture",
    imgSrc: "/feat-vendor/bridal.avif",
    imgAlt: "Bridal Makeup Artists",
  },
  {
    name: "Giovanni Village",
    description: "Wedding Venue",
    pricing: "Price on Request",
    link: "/vendor/bridal-makeup/giovanni-village",
    imgSrc: "/feat-vendor/venue.webp",
    imgAlt: "Bridal Makeup Artists",
  }
]

export interface IFeaturedVendor {
  name: string;
  description: string;
  pricing: string;
  link: string;
  imgSrc: string;
  imgAlt: string;
}


const FeaturedVendor: React.FC = () => {
  return (
    <>
      {featvendor.map((item, index) => (
        <Link key={index} href={item.link}>
          <div className="shadow my-2 border border-gray-200 rounded-lg flex flex-col md:p-1 bg-gray-100">
            <div className=""><Image src={item.imgSrc} alt="Delhi Card" width={400} height={100} className="rounded-lg p-1" style={{ objectFit: "contain" }} /></div>
            <div className="ps-3 py-1.5 pt-1">
              <div className=" text-left">
                <div className="text-lg text-gray-700">{item.name}</div>
                <p className="text-sm text-gray-500">{item.description}</p>
                <h4 className="text-sm text-main-darker py-1"><span className="font-semibold">3,800 onwards</span></h4>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </>

  )
}

export default FeaturedVendor

