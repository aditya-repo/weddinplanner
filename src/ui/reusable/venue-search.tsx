import { IVenueData } from "@/app/vendors/page"
import Image from "next/image"
import Link from "next/link"

const VenueSearch: React.FC<{ vendors: IVenueData[] }> = ({ vendors }) => {
    return (
        <>
            {vendors.map((vendor, index) => {
                return (
                    <div key={index} className="shadow my-2 rounded-lg flex flex-col mt-3">
                        <div className=""><Image src={vendor.image} alt="Delhi Card" width={400} height={200} className="rounded-lg h-50 w-full" style={{ objectFit: "cover" }} /></div>
                        <div className="ps-3 py-1.5 pt-1">
                            <Link href={'/jkd'} className=" text-left">
                                <div className="text-lg text-gray-700">{vendor.name}</div>
                                <h5 className="text-xs text-gray-400"><span>{vendor.location}</span></h5>
                                <h4 className="text-xl text-main-dark mt-1">{vendor.priceRange}</h4>
                            </Link>
                        </div>
                    </div>
                )
            })}
        </>
    )
}

export default VenueSearch