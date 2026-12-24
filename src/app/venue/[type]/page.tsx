import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getVendorCategory } from "@/lib/vendor-categories";
import { vendorProfileMetadata } from "@/lib/vendor-profile-page";
import { getVendor } from "@/lib/vendors";
import VendorProfile from "@/ui/vendors/vendor-profile";

type Props = { params: Promise<{ type: string }> };

const category = getVendorCategory("venues")!;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return vendorProfileMetadata(category, (await params).type);
}

/** `type` is the venue's id. Only verified venues have a page. */
export default async function VenuePage({ params }: Props) {
  const vendor = await getVendor(category, (await params).type);
  if (!vendor) notFound();
  return <VendorProfile vendor={vendor} category={category} />;
}
