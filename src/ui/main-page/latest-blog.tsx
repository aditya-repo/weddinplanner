import Image from "next/image"
import Link from "next/link"

const blogData: IBlogData[] = [
    {
        title: "Forest Weddings Are 2025’s Hot New Venue Trend!",
        description: "Move over beaches and ballrooms - forests are officially the new wedding frontier in India! In 2025 couples are trading chandeliers for canopies, and marble aisles for mossy trails...",
        date: "May 11, 2024",
        link: "/blog",
        imgSrc: "/blog/forest-wedding.avif",
        imgAlt: "Wedding Planning",
    },
    {
        title: "An Udaipur Wedding In Haute Couture & Heart!",
        description: "Who knew a casual introduction by a mutual family friend would lead to the kind of wedding dreams are made of? Devangi and Nikhils love story may have started quietly, but their...",
        date: "May 20, 2023",
        link: "/blog",
        imgSrc: "/blog/blog2.avif",
        imgAlt: "Wedding Planning",
    },
    {
        title: "How Much Does a Honeymoon to Greece Cost?",
        description: "Dreaming of whitewashed buildings, azure waters, and sunsets that look straight out of a movie? Greece is a forever favourite for Indian honeymooners looking for the perfect blend culture...",
        date: "May 20, 2023",
        link: "/blog",
        imgSrc: "/blog/blog3.avif",
        imgAlt: "Wedding Planning",
    },
    {
        title: "8 Resorts In Delhi/NCR Perfect For A Staycation!",
        description: "Whether it&apos;s for your first night after the wedding, your minimoon or just for a weekend away. Whether you are looking for a romantic getaway or a family holiday, there...",
        date: "May 20, 2023",
        link: "/blog",
        imgSrc: "/blog/blog1.avif",
        imgAlt: "Wedding Planning",
    },
]

interface IBlogData {
    title: string
    description: string
    date: string,
    link: string
    imgSrc: string
    imgAlt: string
}

const LatestBlog: React.FC = () => {
    return (
        <>
            {blogData.map((blog, index) => {
                return (
                    <div key={index} className="shadow my-2 border border-gray-200 rounded-lg flex flex-col">
                        <div className=""><Image src={blog.imgSrc} alt="Delhi Card" width={400} height={200} className="rounded-t-lg h-50 w-full" /></div>
                        <div className="ps-3 py-1.5 pt-1">
                            <Link href={blog.link} className=" text-left">
                                <div className="text-lg text-gray-700 py-2">{blog.title}</div>
                                <p className="text-sm text-gray-500 px-1">{blog.description}</p>
                                <h4 className="text-xs text-gray-400 py-3"><span>{blog.date}</span></h4>
                            </Link>
                        </div>
                    </div>
                )
            })}
        </>
    )
}

export default LatestBlog