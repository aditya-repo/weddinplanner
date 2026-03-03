import { getArticles, getArticlesCount, type ArticleType } from "@/lib/articles";

export type PaginatedArticle = { article: ArticleType };

export type PaginatedBlogsResult = {
  articles: PaginatedArticle[];
  totalPages: number;
  currentPage: number;
};

/**
 * Shared helper for blog list pagination.
 * Uses existing getArticles/getArticlesCount DB logic, only parameterized by page number.
 */
export async function getPaginatedBlogs(
  page: number,
  pageSize: number = 10
): Promise<PaginatedBlogsResult> {
  const safePage = Math.max(1, Number.isFinite(page) ? page : 1);

  const totalArticles = await getArticlesCount(true);
  const totalPages = Math.max(1, Math.ceil(totalArticles / pageSize));
  const currentPage = Math.min(safePage, totalPages);

  const paginatedArticles = await getArticles(true, {
    limit: pageSize,
    skip: (currentPage - 1) * pageSize,
  });

  const articles: PaginatedArticle[] = paginatedArticles.map((article) => ({ article }));

  return { articles, totalPages, currentPage };
}

