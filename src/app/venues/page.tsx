import type { Metadata } from "next";
import { getVendorCategory } from "@/lib/vendor-categories";
import { parseVendorQuery, vendorCategoryMetadata } from "@/lib/vendor-seo";
import VendorListing from "@/ui/vendors/vendor-listing";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const category = getVendorCategory("venues")!;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return vendorCategoryMetadata(category, parseVendorQuery(await searchParams));
}

export default async function VenuesPage({ searchParams }: Props) {
  return <VendorListing category={category} query={parseVendorQuery(await searchParams)} />;
}
