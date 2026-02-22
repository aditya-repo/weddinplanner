import Link from "next/link";
import { getMegamenuDataForUI } from "@/lib/megamenu";

export default async function BlogMegamenu() {
  const megamenuData = await getMegamenuDataForUI();

  // If no data, return null
  if (
    megamenuData.browseByCategory.length === 0 &&
    megamenuData.trendingCategories.length === 0 &&
    megamenuData.trendingBlogs.length === 0
  ) {
    return null;
  }

  return (
    <div className="w-[820px] bg-white text-gray-700 grid grid-cols-[1fr_1fr_2fr] gap-4 py-4 text-sm">
      {/* Browse by Category */}
      {megamenuData.browseByCategory.length > 0 && (
        <div className="flex flex-col pl-5">
          <p className="font-semibold text-main-dark mb-1.5">
            Browse by Category
          </p>
          {megamenuData.browseByCategory.map((category) => (
            <Link
              key={category.id}
              href={category.url}
              className="hover:underline hover:text-main-dark"
            >
              <p className="mb-2.5">{category.name}</p>
            </Link>
          ))}
        </div>
      )}

      {/* Trending Categories */}
      {megamenuData.trendingCategories.length > 0 && (
        <div className="flex flex-col pl-5">
          <p className="font-semibold text-main-dark mb-1.5">
            Trending Categories
          </p>
          {megamenuData.trendingCategories.map((category) => (
            <Link
              key={category.id}
              href={category.url}
              className="hover:underline hover:text-main-dark"
            >
              <p className="mb-2.5">{category.name}</p>
            </Link>
          ))}
        </div>
      )}

      {/* Trending Blogs */}
      {megamenuData.trendingBlogs.length > 0 && (
        <div className="flex flex-col pl-5">
          <p className="font-semibold text-main-dark mb-1.5">Trending Blogs</p>
          {megamenuData.trendingBlogs.map((blog) => (
            <Link
              key={blog.id}
              href={blog.url}
              className="hover:underline hover:text-main-dark"
            >
              <p className="mb-2.5">{blog.title}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
