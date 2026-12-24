import type { Metadata } from "next";
import { INVITE_SITE_URL } from "@/lib/invite-seo-utils";
import { getVendor } from "@/lib/vendors";
import { vendorProfilePath, type VendorCategory } from "@/lib/vendor-categories";

export async function vendorProfileMetadata(category: VendorCategory, id: string): Promise<Metadata> {
  // A database failure is shown by the page itself (error.tsx).
  const vendor = await getVendor(category, id).catch(() => null);
  if (!vendor) return { title: "Vendor Not Found | Weddin Planner", robots: "noindex, follow" };
  const title = `${vendor.name}${vendor.city ? `, ${vendor.city}` : ""} | Weddin Planner`;
  return {
    title,
    description: vendor.description.slice(0, 155) || `${vendor.name} on Weddin Planner: ${category.name}.`,
    alternates: { canonical: `${INVITE_SITE_URL}${vendorProfilePath(category.slug, vendor.id)}` },
    robots: "index, follow",
  };
}
