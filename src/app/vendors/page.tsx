import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { vendorCategories, vendorHub } from "@/lib/vendor-categories";
import { vendorHubMetadata } from "@/lib/vendor-seo";
import { getLiveVendorSlugs, getVendors } from "@/lib/vendors";
import VendorCatalog from "@/ui/reusable/vendor-catalog";
import VendorDisplayCard from "@/ui/reusable/vendor-card";
import VendorBreadcrumb from "@/ui/vendors/vendor-breadcrumb";
import VendorInterest from "@/ui/vendors/vendor-interest";
import { VendorEmptyState, VendorErrorState, VendorToolLinks } from "@/ui/vendors/vendor-states";

// Read on every request, so a newly verified vendor shows at once.
export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> => vendorHubMetadata();

async function loadHub() {
  try {
    const live = await getLiveVendorSlugs();
    const sections = await Promise.all(
      vendorCategories
        .filter((c) => live.includes(c.slug))
        .map(async (category) => ({ category, result: await getVendors(category) }))
    );
    return { live, sections };
  } catch (error) {
    console.error("[vendors] could not load the vendor hub", error);
    return null;
  }
}

export default async function VendorsPage() {
  const hub = await loadHub();

  return (
    <div className="mx-auto max-w-[1300px] px-4 pb-10">
      <VendorBreadcrumb crumbs={[{ name: "Vendors" }]} />
      <h1 className="pb-4 pt-2 text-xl text-gray-700 md:text-2xl">{vendorHub.h1}</h1>

      {!hub ? (
        <VendorErrorState retryHref="/vendors" />
      ) : (
        <>
          <div className="mb-8">
            <VendorCatalog liveSlugs={hub.live} showAll />
          </div>
          {hub.sections.map(
            ({ category, result }) =>
              result.state === "live" && (
                <section key={category.slug} className="mb-8">
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-main-dark">{category.h1}</h2>
                    <Link className="text-main-dark" href={category.path}>
                      View all <span className="sr-only">{category.h1} </span>
                      <FontAwesomeIcon icon={faAngleRight} className="h-4" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    {result.vendors.slice(0, 3).map((vendor) => (
                      <VendorDisplayCard key={vendor.id} vendor={vendor} category={category.slug} />
                    ))}
                  </div>
                </section>
              )
          )}
          {hub.live.length === 0 ? (
            <VendorEmptyState content={vendorHub.empty} links={vendorHub.links} />
          ) : (
            <div className="space-y-8">
              <VendorToolLinks links={vendorHub.links} />
              <VendorInterest modes={["business"]} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
