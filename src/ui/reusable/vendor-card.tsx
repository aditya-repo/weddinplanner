import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import { vendorProfilePath } from "@/lib/vendor-categories";
import type { PublicVendor } from "@/lib/vendors";

/** The vendor's own cover image, or their initial when there is none. Never a stock photo. */
export const VendorImage: React.FC<{ vendor: PublicVendor; className: string }> = ({ vendor, className }) =>
  vendor.image ? (
    <Image src={vendor.image} height={400} width={800} alt={vendor.name} unoptimized className={`object-cover w-full ${className}`} />
  ) : (
    <div aria-hidden="true" className={`flex w-full items-center justify-center bg-main-light text-5xl text-main-dark ${className}`}>
      {vendor.name.charAt(0).toUpperCase()}
    </div>
  );

/** Shows only what the vendor's profile holds. */
const VendorDisplayCard: React.FC<{ vendor: PublicVendor; category: string }> = ({ vendor, category }) => (
  <Link href={vendorProfilePath(category, vendor.id)} className="block hover:shadow md:rounded-xl p-3 bg-white">
    <VendorImage vendor={vendor} className="rounded-lg h-60" />
    <div className="flex justify-between items-center gap-3 pt-2 text-gray-600 mb-1">
      <h3>{vendor.name}</h3>
      <span className="flex shrink-0 items-center gap-1 text-xs text-green-700">
        <FontAwesomeIcon icon={faCircleCheck} className="w-4" /> Verified
      </span>
    </div>
    {vendor.city && <p className="text-sm text-gray-500 mb-1">{vendor.city}</p>}
    {vendor.description && <p className="text-sm text-gray-600 line-clamp-2">{vendor.description}</p>}
    <div className="flex items-center gap-2 mt-2">
      <FontAwesomeIcon icon={faInfoCircle} className="w-4 text-main-dark" />
      <span className="text-xs text-gray-600 underline">View Page</span>
    </div>
  </Link>
);

export default VendorDisplayCard;
