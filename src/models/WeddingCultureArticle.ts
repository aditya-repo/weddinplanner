import mongoose, { Schema, Model } from "mongoose";

export interface IWeddingCultureFAQ {
  question: string;
  answer: string;
}

export interface IWeddingCultureAuthor {
  name: string;
  bio?: string;
  profileImage?: string;
}

export interface IWeddingCultureArticle {
  _id?: string;
  title: string;
  slug: string;
  description: string;
  category?: string;
  subCategory?: string;
  coverImage?: string;
  coverImageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  body: unknown;
  htmlContent?: string;
  excerpt?: string;
  published: boolean;
  author?: IWeddingCultureAuthor;
  faqs?: IWeddingCultureFAQ[];
  createdAt: Date;
  updatedAt: Date;
}

const WeddingCultureFAQSchema = new Schema<IWeddingCultureFAQ>(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { _id: false }
);

const WeddingCultureAuthorSchema = new Schema<IWeddingCultureAuthor>(
  {
    name: { type: String, required: true },
    bio: { type: String },
    profileImage: { type: String },
  },
  { _id: false }
);

const WeddingCultureArticleSchema = new Schema<IWeddingCultureArticle>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, required: true },
    category: { type: String },
    subCategory: { type: String },
    coverImage: { type: String },
    coverImageAlt: { type: String },
    seoTitle: { type: String },
    seoDescription: { type: String },
    body: { type: Schema.Types.Mixed, required: true },
    htmlContent: { type: String },
    excerpt: { type: String },
    published: { type: Boolean, default: false, index: true },
    author: { type: WeddingCultureAuthorSchema },
    faqs: { type: [WeddingCultureFAQSchema], default: [] },
  },
  { timestamps: true, collection: "weddingculturearticles" }
);

if ((mongoose.models as Record<string, unknown>)["WeddingCultureArticle"]) {
  delete (mongoose.models as Record<string, unknown>)["WeddingCultureArticle"];
}

const WeddingCultureArticle: Model<IWeddingCultureArticle> =
  mongoose.model<IWeddingCultureArticle>(
    "WeddingCultureArticle",
    WeddingCultureArticleSchema
  );

export default WeddingCultureArticle;

