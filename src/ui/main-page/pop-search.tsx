import Image from "next/image"
import Link from "next/link"

const popSearch = [
    {
        name: "Bridal Wear",
        link: "/delhi",
        imgSrc: "https://cdn.weddinplanner.com/blogs/1798098834167-home-bride-wear.webp",
        imgAlt: "Delhi"
    },
    {
        name: "Bridal Makeup Artists",
        link: "/mumbai",
        imgSrc: "/searched/mua.webp",
        imgAlt: "Mumbai"
    },
    {
        name: "Photographers",
        link: "/pune",
        imgSrc: "/photography.webp",
        imgAlt: "Pune"
    },
    {
        name: "Groom Wears",
        link: "/pune",
        imgSrc: "/searched/groom-wear.webp",
        imgAlt: "Pune"
    },
    {
        name: "Catering Services",
        link: "/pune",
        imgSrc: "/searched/caterers.avif",
        imgAlt: "Pune"
    },
    {
        name: "Decorators",
        link: "/pune",
        imgSrc: "/searched/decorators.webp",
        imgAlt: "Pune"
    }
]

const PopularSearch: React.FC = () => {
    return (
        <>
        {popSearch.map((item, index) => (
            <div key={index} className="shadow my-2 md:p-1 bg-gray-100">
                <div><Image src={item.imgSrc} alt="Delhi Card" width={400} height={200} className=" h-50" style={{ objectFit: "cover" }} /></div>
                <div className="pt-2 pb-3"> <Link href={item.link} className="text-main-dark text-left ps-3 text-sm">{item.name}</Link></div>
            </div>
        ))}
        </>
    )
}

export default PopularSearch