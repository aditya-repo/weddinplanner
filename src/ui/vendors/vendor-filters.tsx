import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import type { VendorQuery } from "@/lib/vendors";

const control = "h-10 rounded-lg border border-gray-200 bg-white px-2 text-sm text-gray-600 shadow-sm";

/** Search, city and sort. A plain GET form, so every result has its own URL. */
const VendorFilters: React.FC<{ path: string; cities: string[]; query: VendorQuery }> = ({ path, cities, query }) => {
  const city = cities.find((c) => c.toLowerCase() === query.city?.toLowerCase()) ?? "";
  return (
    <form action={path} className="mb-4 flex flex-wrap items-center gap-2">
      <div className="flex w-full items-center rounded-lg shadow-sm md:w-auto">
        <span className="flex h-10 items-center rounded-l-lg border border-r-0 border-gray-200 bg-white pl-3 text-gray-500">
          <FontAwesomeIcon icon={faSearch} className="w-4" />
        </span>
        <input
          type="search"
          name="q"
          aria-label="Search vendors"
          defaultValue={query.q}
          placeholder="Search..."
          className="h-10 w-full rounded-r-lg border border-l-0 border-gray-200 bg-white px-2 outline-none md:w-[300px]"
        />
      </div>
      <select name="city" aria-label="City" defaultValue={city} className={control}>
        <option value="">All cities</option>
        {cities.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select name="sort" aria-label="Sort by" defaultValue={query.sort} className={control}>
        <option value="newest">Newest first</option>
        <option value="name">Name A to Z</option>
      </select>
      <button type="submit" className="h-10 cursor-pointer rounded-lg bg-main-dark px-4 text-sm text-white hover:opacity-90">
        Search
      </button>
      {(query.q || query.city) && (
        <Link href={path} className="px-2 text-sm text-main-dark hover:underline">Clear</Link>
      )}
    </form>
  );
};

export default VendorFilters;
