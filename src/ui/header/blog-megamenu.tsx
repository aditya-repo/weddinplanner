import Link from "next/link";

type MegamenuCategory = {
  id: string;
  name: string;
  url: string;
  order: number;
};

type MegamenuTrendingBlog = {
  id: string;
  title: string;
  url: string;
};

type MegamenuData = {
  browseByCategory: MegamenuCategory[];
  trendingCategories: MegamenuCategory[];
  trendingBlogs: MegamenuTrendingBlog[];
};

async function getMegamenuData(): Promise<MegamenuData> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3030";
    const response = await fetch(`${baseUrl}/api/megamenu/categories`, {
      next: {
        revalidate: 3600, // Revalidate every hour
        tags: ["megamenu-categories"],
      },
    });

    if (!response.ok) {
      console.error("Failed to fetch megamenu data");
      return {
        browseByCategory: [],
        trendingCategories: [],
        trendingBlogs: [],
      };
    }

    const data = await response.json();
    return {
      browseByCategory: data.browseByCategory || [],
      trendingCategories: data.trendingCategories || [],
      trendingBlogs: data.trendingBlogs || [],
    };
  } catch (error) {
    console.error("Error fetching megamenu data:", error);
    return {
      browseByCategory: [],
      trendingCategories: [],
      trendingBlogs: [],
    };
  }
}

export default async function BlogMegamenu() {
  const megamenuData = await getMegamenuData();

  // If no data, return null
  if (
    megamenuData.browseByCategory.length === 0 &&
    megamenuData.trendingCategories.length === 0 &&
    megamenuData.trendingBlogs.length === 0
  ) {
    return null;
  }

  return (
    <div className="w-[820px] bg-white text-gray-700 grid grid-cols-[1fr_1fr_1.5fr] gap-4 py-4">
      {/* Browse by Category */}
      {megamenuData.browseByCategory.length > 0 && (
        <div className="flex flex-col pl-5">
          <p className="font-semibold text-main-dark mb-1.5 text-sm">Browse by Category</p>
          {megamenuData.browseByCategory.map((category) => (
            <Link
              key={category.id}
              href={category.url}
              className="hover:underline hover:text-main-dark text-sm"
            >
              <p className="mb-2.5">{category.name}</p>
            </Link>
          ))}
        </div>
      )}

      {/* Trending Categories */}
      {megamenuData.trendingCategories.length > 0 && (
        <div className="flex flex-col pl-5">
          <p className="font-semibold text-main-dark mb-1.5 text-sm">Trending Categories</p>
          {megamenuData.trendingCategories.map((category) => (
            <Link
              key={category.id}
              href={category.url}
              className="hover:underline hover:text-main-dark text-sm"
            >
              <p className="mb-2.5">{category.name}</p>
            </Link>
          ))}
        </div>
      )}

      {/* Trending Blogs */}
      {megamenuData.trendingBlogs.length > 0 && (
        <div className="flex flex-col pl-5">
          <p className="font-semibold text-main-dark mb-1.5 text-sm">Trending Blogs</p>
          {megamenuData.trendingBlogs.map((blog) => (
            <Link
              key={blog.id}
              href={blog.url}
              className="hover:underline hover:text-main-dark text-sm"
            >
              <p className="mb-2.5">{blog.title}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
