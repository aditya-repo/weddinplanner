import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  baseUrl,
}: PaginationProps) {
  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 7;

    if (totalPages <= maxVisible) {
      // Show all pages if total is less than max visible
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (currentPage > 3) {
        pages.push("...");
      }

      // Show pages around current page
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push("...");
      }

      // Always show last page
      pages.push(totalPages);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  const buildHref = (pageNum: number) => {
    // Path-based pagination for main blog listing
    if (baseUrl === "/blog") {
      return pageNum === 1 ? "/blog" : `/blog/page/${pageNum}`;
    }
    // Default: query-based fallback for other sections (e.g. categories)
    return `${baseUrl}${baseUrl.includes("?") ? "&" : "?"}page=${pageNum}`;
  };

  return (
    <nav aria-label="Pagination" className="flex justify-center items-center gap-2 mt-12">
      {/* Previous Button */}
      {currentPage > 1 ? (
        <Link
          href={buildHref(currentPage - 1)}
          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-main-dark transition-colors text-gray-700"
        >
          Previous
        </Link>
      ) : (
        <span className="px-4 py-2 border border-gray-200 rounded-lg text-gray-400 cursor-not-allowed">
          Previous
        </span>
      )}

      {/* Page Numbers */}
      <div className="flex gap-2">
        {pageNumbers.map((page, index) => {
          if (page === "...") {
            return (
              <span
                key={`ellipsis-${index}`}
                className="px-3 py-2 text-gray-500"
              >
                ...
              </span>
            );
          }

          const pageNum = page as number;
          const isActive = pageNum === currentPage;

          return (
            <Link
              key={pageNum}
              href={buildHref(pageNum)}
              className={`px-4 py-2 min-w-[40px] text-center rounded-lg transition-colors ${
                isActive
                  ? "bg-main-dark text-white border border-main-dark"
                  : "border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-main-dark"
              }`}
            >
              {pageNum}
            </Link>
          );
        })}
      </div>

      {/* Next Button */}
      {currentPage < totalPages ? (
        <Link
          href={buildHref(currentPage + 1)}
          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-main-dark transition-colors text-gray-700"
        >
          Next
        </Link>
      ) : (
        <span className="px-4 py-2 border border-gray-200 rounded-lg text-gray-400 cursor-not-allowed">
          Next
        </span>
      )}
    </nav>
  );
}
