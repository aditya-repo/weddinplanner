import { redirect } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

/**
 * Redirect /blog/category/[slug] to /blog/[slug] so category pages live under /blog without /category.
 */
export default async function BlogCategoryRedirectPage({ params }: Props) {
  const { slug } = await params;
  redirect(`/blog/${slug}`);
}
