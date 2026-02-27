import { redirect } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
};

/**
 * Redirect /blog/category/[slug] to /blog/[slug] so category pages live under /blog without /category.
 */
export default async function BlogCategoryRedirectPage({
  params,
  searchParams,
}: Props) {
  const { slug } = await params;
  const { page } = await searchParams;
  const search = page ? `?page=${page}` : "";
  redirect(`/blog/${slug}${search}`);
}
