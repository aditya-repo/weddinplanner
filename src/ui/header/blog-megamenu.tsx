import Link from "next/link";
import { getMegamenuDataForUI } from "@/lib/megamenu";
import { megamenuColumnBg } from "./megamenu-column-bg";

export default async function BlogMegamenu() {
  const megamenuData = await getMegamenuDataForUI();

  if (
    megamenuData.browseByCategory.length === 0 &&
    megamenuData.trendingCategories.length === 0 &&
    megamenuData.trendingBlogs.length === 0
  ) {
    return null;
  }

  const columns: {
    key: string;
    title: string;
    links: { id: string; label: string; url: string }[];
  }[] = [];

  if (megamenuData.browseByCategory.length > 0) {
    columns.push({
      key: "browse",
      title: "Browse by Category",
      links: megamenuData.browseByCategory.map((category) => ({
        id: category.id,
        label: category.name,
        url: category.url,
      })),
    });
  }

  if (megamenuData.trendingCategories.length > 0) {
    columns.push({
      key: "trending-cats",
      title: "Trending Categories",
      links: megamenuData.trendingCategories.map((category) => ({
        id: category.id,
        label: category.name,
        url: category.url,
      })),
    });
  }

  if (megamenuData.trendingBlogs.length > 0) {
    columns.push({
      key: "trending-blogs",
      title: "Trending Blogs",
      links: megamenuData.trendingBlogs.map((blog) => ({
        id: blog.id,
        label: blog.title,
        url: blog.url,
      })),
    });
  }

  return (
    <div
      className="w-[920px] bg-white text-gray-700 grid text-sm shadow-lg overflow-hidden"
      style={{
        // Category names are short; article titles get the remaining width
        gridTemplateColumns: columns
          .map(({ key }) =>
            key === "trending-blogs" ? "minmax(0, 1fr)" : "minmax(210px, auto)",
          )
          .join(" "),
      }}
    >
      {columns.map((column, index) => (
        <div
          key={column.key}
          className={`flex flex-col px-5 py-4 ${megamenuColumnBg(index)}`}
        >
          <p className="font-semibold text-main-dark mb-1.5">{column.title}</p>
          {column.links.map((link) => (
            <Link
              key={link.id}
              href={link.url}
              className="hover:underline hover:text-main-dark"
            >
              <p className="mb-2.5 whitespace-normal">{link.label}</p>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
