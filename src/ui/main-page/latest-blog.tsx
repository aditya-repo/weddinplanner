import Image from "next/image"
import Link from "next/link"

interface IBlogArticle {
    id: string
    title: string
    description: string
    slug: string
    coverImage?: string
    coverImageAlt?: string
    createdAt: string
    readingTime?: number
}

interface LatestBlogProps {
    articles: IBlogArticle[]
    /** Section the articles live in. */
    basePath?: string
}

const LatestBlog: React.FC<LatestBlogProps> = ({ articles, basePath = "/blog" }) => {
    if (!articles || articles.length === 0) {
        return null;
    }

    return (
        <>
            {articles.map((article) => {
                return (
                    <div key={article.id} className="shadow my-2 border border-gray-200 rounded-lg flex flex-col bg-gray-100">
                        <div className="">
                            {article.coverImage ? (
                                <Image 
                                    src={article.coverImage} 
                                    alt={article.coverImageAlt || article.title} 
                                    width={400} 
                                    height={200} 
                                    className="rounded-t-lg h-50 w-full object-cover" 
                                />
                            ) : (
                                <div className="rounded-t-lg h-50 w-full bg-gray-200"></div>
                            )}
                        </div>
                        <div className="ps-3 py-1.5 pt-1">
                            <Link href={`${basePath}/${article.slug}`} className="text-left">
                                <div className="text-lg text-gray-700 py-2">{article.title}</div>
                                <p className="text-sm text-gray-500 px-1 line-clamp-2">{article.description}</p>
                                <h4 className="text-xs text-gray-400 py-3">
                                    <span>{new Date(article.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" })}</span>
                                    {article.readingTime && <span className="ml-2">• {article.readingTime} min read</span>}
                                </h4>
                            </Link>
                        </div>
                    </div>
                )
            })}
        </>
    )
}

export default LatestBlog