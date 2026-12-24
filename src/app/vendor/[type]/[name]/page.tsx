import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getVendorCategory } from "@/lib/vendor-categories";
import { vendorProfileMetadata } from "@/lib/vendor-profile-page";
import { getVendor } from "@/lib/vendors";
import VendorProfile from "@/ui/vendors/vendor-profile";

type Props = { params: Promise<{ type: string; name: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type, name } = await params;
  const category = getVendorCategory(type);
  return category ? vendorProfileMetadata(category, name) : { title: "Not Found" };
}

/** `name` is the vendor's id. Only verified vendors have a page. */
export default async function VendorPage({ params }: Props) {
  const { type, name } = await params;
  const category = getVendorCategory(type);
  const vendor = category && (await getVendor(category, name));
  if (!category || !vendor) notFound();
  return <VendorProfile vendor={vendor} category={category} />;
}
