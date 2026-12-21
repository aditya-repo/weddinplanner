import mongoose, { Schema, Model } from "mongoose";

export interface IWeddingCultureParentFAQ {
  question: string;
  answer: string;
}

export interface IWeddingCultureParentPage {
  _id?: string;
  role: "parent";
  title: string;
  description?: string;
  coverImage?: string;
  coverImageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  body: unknown;
  htmlContent?: string;
  excerpt?: string;
  faqs?: IWeddingCultureParentFAQ[];
  createdAt: Date;
  updatedAt: Date;
}

const WeddingCultureParentFAQSchema = new Schema<IWeddingCultureParentFAQ>(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { _id: false }
);

const WeddingCultureParentPageSchema = new Schema<IWeddingCultureParentPage>(
  {
    role: { type: String, required: true, enum: ["parent"], default: "parent", unique: true, index: true },
    title: { type: String, required: true },
    description: { type: String },
    coverImage: { type: String },
    coverImageAlt: { type: String },
    seoTitle: { type: String },
    seoDescription: { type: String },
    body: { type: Schema.Types.Mixed, required: true },
    htmlContent: { type: String },
    excerpt: { type: String },
    faqs: { type: [WeddingCultureParentFAQSchema], default: [] },
  },
  { timestamps: true, collection: "weddingcultureparentpages" }
);

if ((mongoose.models as Record<string, unknown>)["WeddingCultureParentPage"]) {
  delete (mongoose.models as Record<string, unknown>)["WeddingCultureParentPage"];
}

const WeddingCultureParentPage: Model<IWeddingCultureParentPage> =
  mongoose.model<IWeddingCultureParentPage>(
    "WeddingCultureParentPage",
    WeddingCultureParentPageSchema
  );

export default WeddingCultureParentPage;

