import { VENDORS_PATH, type VendorCategory } from "@/lib/vendor-categories";
import type { PublicVendor } from "@/lib/vendors";
import { VendorImage } from "@/ui/reusable/vendor-card";
import VendorsLink from "@/ui/reusable/vendors-link";
import VendorBreadcrumb from "./vendor-breadcrumb";

/** A verified vendor's page. Every value comes from the vendor's own profile. */
const VendorProfile: React.FC<{ vendor: PublicVendor; category: VendorCategory }> = ({ vendor, category }) => (
  <div className="mx-auto max-w-[1300px] px-4 pb-10">
    <VendorBreadcrumb
      crumbs={[{ name: "Vendors", href: VENDORS_PATH }, { name: category.name, href: category.path }, { name: vendor.name }]}
    />
    <VendorImage vendor={vendor} className="max-h-97 min-h-48" />
    <div className="border border-gray-200 bg-white px-5 py-4 shadow">
      <h1 className="text-xl font-semibold text-gray-600">{vendor.name}</h1>
      <p className="mt-1 text-sm text-gray-500">
        {[category.name, vendor.city].filter(Boolean).join(", ")}
      </p>
    </div>
    {vendor.description && (
      <section className="mt-5 bg-white text-gray-600 shadow">
        <h2 className="border border-gray-200 px-5 py-3 text-lg">About {vendor.name}</h2>
        <p className="whitespace-pre-line border border-t-0 border-gray-200 p-5 text-sm">{vendor.description}</p>
      </section>
    )}
    <VendorsLink />
  </div>
);

export default VendorProfile;
