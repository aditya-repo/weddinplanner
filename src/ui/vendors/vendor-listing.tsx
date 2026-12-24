import { VENDORS_PATH, type VendorCategory } from "@/lib/vendor-categories";
import { getVendors, type VendorQuery } from "@/lib/vendors";
import Pagination from "@/ui/reusable/pagination";
import VendorDisplayCard from "@/ui/reusable/vendor-card";
import VendorsLink from "@/ui/reusable/vendors-link";
import VendorBreadcrumb from "./vendor-breadcrumb";
import VendorFilters from "./vendor-filters";
import VendorInterest from "./vendor-interest";
import { VendorEmptyState, VendorErrorState, VendorNoResults, VendorToolLinks } from "./vendor-states";

/** Pagination links that keep the search and filters. */
function listUrl(path: string, query: VendorQuery) {
  const params = new URLSearchParams();
  if (query.q) params.set("q", query.q);
  if (query.city) params.set("city", query.city);
  if (query.sort === "name") params.set("sort", "name");
  const search = params.toString();
  return search ? `${path}?${search}` : path;
}

/** One category page. The database decides between listings and the pre-launch state. */
const VendorListing: React.FC<{ category: VendorCategory; query: VendorQuery }> = async ({ category, query }) => {
  const result = await getVendors(category, query);
  const hasInventory = result.state === "live" || result.state === "no-results";

  return (
    <div className="mx-auto max-w-[1300px] px-4 pb-10">
      <VendorBreadcrumb crumbs={[{ name: "Vendors", href: VENDORS_PATH }, { name: category.name }]} />
      <div className="pb-4 pt-2 text-gray-700">
        <h1 className="text-xl md:text-2xl">{category.h1}</h1>
        {result.state === "live" && (
          <p className="text-sm text-gray-600">
            <strong className="text-gray-800">{result.total}</strong> verified {result.total === 1 ? "listing" : "listings"}
          </p>
        )}
      </div>

      {hasInventory && <VendorFilters path={category.path} cities={result.cities} query={query} />}

      {result.state === "error" && <VendorErrorState retryHref={category.path} />}
      {result.state === "empty" && (
        <VendorEmptyState content={category.empty} links={category.links} category={category.slug} />
      )}
      {result.state === "no-results" && <VendorNoResults clearHref={category.path} />}
      {result.state === "live" && (
        <>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {result.vendors.map((vendor) => (
              <VendorDisplayCard key={vendor.id} vendor={vendor} category={category.slug} />
            ))}
          </div>
          {result.totalPages > 1 && (
            <Pagination currentPage={result.page} totalPages={result.totalPages} baseUrl={listUrl(category.path, query)} />
          )}
        </>
      )}

      {hasInventory && (
        <div className="mt-10 space-y-8">
          <VendorToolLinks links={category.links} />
          <VendorInterest category={category.slug} modes={["business"]} />
        </div>
      )}
      <VendorsLink current={category.slug} />
    </div>
  );
};

export default VendorListing;
