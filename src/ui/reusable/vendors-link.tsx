import Link from "next/link";
import { vendorCategories } from "@/lib/vendor-categories";

/** Links to the other category pages. */
const VendorsLink: React.FC<{ current?: string }> = ({ current }) => (
  <nav aria-labelledby="vendor-categories-heading" className="my-10">
    <h2 id="vendor-categories-heading" className="mb-3">Wedding Vendors</h2>
    <ul className="grid grid-cols-2 gap-x-3 gap-y-2 md:grid-cols-3">
      {vendorCategories
        .filter((c) => c.slug !== current)
        .map((c) => (
          <li key={c.slug}>
            <Link href={c.path} className="text-xs text-gray-500 hover:text-main-dark hover:underline md:text-sm">
              {c.h1}
            </Link>
          </li>
        ))}
    </ul>
  </nav>
);

export default VendorsLink;
