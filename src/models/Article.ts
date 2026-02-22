import mongoose, { Schema, Model } from "mongoose";

export interface IArticleAuthor {
  name: string;
  bio?: string;
  profileImage?: string;
}

export interface IArticleImageDimensions {
  width: number;
  height: number;
}

export interface IArticle {
  _id?: string;
  title: string;
  slug: string;
  description: string;
  coverImage?: string;
  coverImageAlt?: string;
  coverImageDimensions?: IArticleImageDimensions;
  seoTitle?: string;
  seoDescription?: string;
  body: unknown;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
  keywords?: string[];
  tagIds?: mongoose.Types.ObjectId[];
  author?: IArticleAuthor;
  category?: string;
  categoryId?: mongoose.Types.ObjectId;
  categoryIds?: mongoose.Types.ObjectId[];
  categorySlug?: string;
  categorySlugs?: string[];
  readingTime?: number;
  excerpt?: string;
  focusKeyword?: string;
  metaRobots?: string;
  priority?: number;
  changeFrequency?: string;
  ogImage?: string;
  viewCount?: number;
  lastViewedAt?: Date;
  relatedArticleIds?: string[];
  htmlContent?: string;
}

const ArticleAuthorSchema = new Schema<IArticleAuthor>(
  { name: { type: String, required: true }, bio: { type: String }, profileImage: { type: String } },
  { _id: false }
);

const ArticleImageDimensionsSchema = new Schema<IArticleImageDimensions>(
  { width: { type: Number, required: true }, height: { type: Number, required: true } },
  { _id: false }
);

const ArticleSchema = new Schema<IArticle>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    coverImage: { type: String },
    coverImageAlt: { type: String },
    coverImageDimensions: { type: ArticleImageDimensionsSchema },
    seoTitle: { type: String },
    seoDescription: { type: String },
    body: { type: Schema.Types.Mixed, required: true },
    published: { type: Boolean, default: false },
    keywords: [{ type: String }],
    tagIds: [{ type: Schema.Types.ObjectId, ref: "Tag" }],
    author: { type: ArticleAuthorSchema },
    category: { type: String },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category" },
    categoryIds: [{ type: Schema.Types.ObjectId, ref: "Category" }],
    categorySlug: { type: String },
    categorySlugs: [{ type: String }],
    readingTime: { type: Number },
    excerpt: { type: String },
    focusKeyword: { type: String },
    metaRobots: { type: String, default: "index, follow" },
    priority: { type: Number, default: 0.8 },
    changeFrequency: { type: String, default: "weekly" },
    ogImage: { type: String },
    viewCount: { type: Number, default: 0 },
    lastViewedAt: { type: Date },
    relatedArticleIds: [{ type: Schema.Types.ObjectId, ref: "Article" }],
    htmlContent: { type: String },
  },
  { timestamps: true }
);

if ((mongoose.models as Record<string, unknown>)["Article"]) {
  delete (mongoose.models as Record<string, unknown>)["Article"];
}

const Article: Model<IArticle> = mongoose.model<IArticle>("Article", ArticleSchema);
export default Article;
