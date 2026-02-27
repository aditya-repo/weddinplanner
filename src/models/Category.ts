import mongoose, { Schema, Model } from "mongoose";

/**
 * Shared with wysiwyg CMS: same MongoDB collection "categories".
 * Keep schema in sync with wysiwyg/models/Category.ts.
 * Use the same MONGODB_URI as wysiwyg so category data is shared.
 */
export interface ICategory {
  _id?: string;
  name: string;
  slug: string;
  description?: string;
  seoTitle?: string;
  seoDescription?: string;
  metaKeywords?: string[];
  focusKeyword?: string;
  metaRobots?: string;
  coverImage?: string;
  coverImageAlt?: string;
  coverImageDimensions?: { width: number; height: number };
  ogImage?: string;
  priority?: number;
  changeFrequency?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, trim: true },
    seoTitle: { type: String, trim: true },
    seoDescription: { type: String, trim: true },
    metaKeywords: [{ type: String, trim: true }],
    focusKeyword: { type: String, trim: true },
    metaRobots: { type: String, default: "index, follow" },
    coverImage: { type: String },
    coverImageAlt: { type: String, trim: true },
    coverImageDimensions: { width: { type: Number }, height: { type: Number } },
    ogImage: { type: String },
    priority: { type: Number, default: 0.5, min: 0, max: 1 },
    changeFrequency: {
      type: String,
      enum: ["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"],
      default: "weekly",
    },
  },
  { timestamps: true }
);

if (mongoose.models.Category) {
  delete (mongoose.models as Record<string, unknown>)["Category"];
}

const Category: Model<ICategory> = mongoose.model<ICategory>("Category", CategorySchema);
export default Category;
