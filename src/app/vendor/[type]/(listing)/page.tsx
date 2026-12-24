import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getVendorCategory } from "@/lib/vendor-categories";
import { parseVendorQuery, vendorCategoryMetadata } from "@/lib/vendor-seo";
import VendorListing from "@/ui/vendors/vendor-listing";

type Props = {
  params: Promise<{ type: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const category = getVendorCategory((await params).type);
  return category ? vendorCategoryMetadata(category, parseVendorQuery(await searchParams)) : { title: "Not Found" };
}

export default async function VendorCategoryPage({ params, searchParams }: Props) {
  const category = getVendorCategory((await params).type);
  if (!category) notFound();
  return <VendorListing category={category} query={parseVendorQuery(await searchParams)} />;
}
