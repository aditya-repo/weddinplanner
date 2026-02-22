import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";

export async function POST(request: Request) {
  try {
    const { secret, slug, type, path } = await request.json();

    // Verify secret
    if (secret !== process.env.REVALIDATION_SECRET) {
      return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
    }

    if (type === "article" && slug) {
      // Revalidate specific article
      revalidatePath(`/blog/${slug}`);
      revalidateTag(`article-${slug}`);

      return NextResponse.json({
        revalidated: true,
        path: `/blog/${slug}`,
        now: Date.now(),
      });
    }

    if (type === "category" && slug) {
      // Revalidate specific category page
      revalidatePath(`/blog/category/${slug}`);
      revalidateTag(`category-${slug}`);
      // Also revalidate the category API endpoint
      revalidatePath(`/api/categories/${slug}`);
      revalidateTag(`category-${slug}`);

      return NextResponse.json({
        revalidated: true,
        path: `/blog/category/${slug}`,
        now: Date.now(),
      });
    }

    if (type === "all") {
      // Revalidate all blog pages
      revalidatePath("/blog", "layout");
      revalidateTag("blog-articles");

      return NextResponse.json({
        revalidated: true,
        path: "/blog",
        now: Date.now(),
      });
    }

    if (type === "path" && path) {
      revalidatePath(path);
      return NextResponse.json({
        revalidated: true,
        path,
        now: Date.now(),
      });
    }

    return NextResponse.json({ message: "Invalid type" }, { status: 400 });
  } catch {
    return NextResponse.json(
      { message: "Error revalidating" },
      { status: 500 }
    );
  }
}
