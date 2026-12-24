import { notFound, permanentRedirect } from "next/navigation";
import { getVendorCategory } from "@/lib/vendor-categories";

/** Unknown categories are a real 404; venues have their own page. */
export default async function VendorTypeLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ type: string }>;
}) {
  const category = getVendorCategory((await params).type);
  if (!category) notFound();
  if (category.path !== `/vendor/${category.slug}`) permanentRedirect(category.path);
  return children;
}
