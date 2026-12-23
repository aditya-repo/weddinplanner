import mongoose, { Schema, Model } from "mongoose";

export type InviteLanguage = "hi" | "en";
export type InviteAvailability = "InStock" | "OutOfStock" | "PreOrder";

export interface IInviteMedia {
  /** Watermarked preview ONLY. The clean final file is never public. */
  previewVideoUrl: string;
  thumbnailUrl: string;
  thumbnailAlt: string;
  width: number;
  height: number;
  durationSeconds: number;
  uploadDate: Date;
}

export interface IInviteSlide {
  order: number;
  heading: string;
  text: string;
}

export interface IInviteDelivery {
  format?: string;
  resolution?: string;
  aspectRatio?: string;
  turnaroundHours?: number;
  revisions?: number;
}

export interface IInviteMusicCredit {
  title: string;
  artist: string;
  license: string;
  licenseUrl: string;
  sourceUrl?: string;
}

export interface IInviteFaq {
  question: string;
  answer: string;
}

export interface IInviteTemplate {
  _id?: string;
  templateId: string;
  serial: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  categorySlugs: string[];
  religionSlugs?: string[];
  theme?: string;
  /** From metadata.json: product name, artwork style and what moves. */
  product?: string;
  artStyle?: string;
  motion?: string;
  styleTags?: string[];
  colors?: string[];
  language: InviteLanguage;
  availableLanguages?: string[];
  media: IInviteMedia;
  finalFileKey?: string;
  slides?: IInviteSlide[];
  customisableFields?: string[];
  delivery?: IInviteDelivery;
  price?: number;
  salePrice?: number;
  /** Real end of the offer. After it the price goes back to `price`. */
  saleEndsAt?: Date;
  currency?: string;
  availability?: InviteAvailability;
  musicCredit?: IInviteMusicCredit;
  faqs?: IInviteFaq[];
  relatedTemplateIds?: mongoose.Types.ObjectId[];
  seoTitle?: string;
  seoDescription?: string;
  focusKeyword?: string;
  keywords?: string[];
  ogImage?: string;
  metaRobots?: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const InviteMediaSchema = new Schema<IInviteMedia>(
  {
    previewVideoUrl: { type: String, required: true },
    thumbnailUrl: { type: String, required: true },
    thumbnailAlt: { type: String, required: true },
    width: { type: Number, default: 720 },
    height: { type: Number, default: 1280 },
    durationSeconds: { type: Number, required: true },
    uploadDate: { type: Date, required: true },
  },
  { _id: false }
);

const InviteSlideSchema = new Schema<IInviteSlide>(
  { order: { type: Number }, heading: { type: String }, text: { type: String } },
  { _id: false }
);

const InviteDeliverySchema = new Schema<IInviteDelivery>(
  {
    format: { type: String, default: "MP4" },
    resolution: { type: String, default: "1080x1920" },
    aspectRatio: { type: String, default: "9:16" },
    turnaroundHours: { type: Number },
    revisions: { type: Number },
  },
  { _id: false }
);

const InviteMusicCreditSchema = new Schema<IInviteMusicCredit>(
  {
    title: { type: String },
    artist: { type: String },
    license: { type: String },
    licenseUrl: { type: String },
    sourceUrl: { type: String },
  },
  { _id: false }
);

const InviteFaqSchema = new Schema<IInviteFaq>(
  { question: { type: String }, answer: { type: String } },
  { _id: false }
);

const InviteTemplateSchema = new Schema<IInviteTemplate>(
  {
    templateId: { type: String, required: true, unique: true },
    serial: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    categorySlugs: { type: [String], required: true },
    religionSlugs: [{ type: String }],
    theme: { type: String },
    product: { type: String },
    artStyle: { type: String },
    motion: { type: String },
    styleTags: [{ type: String }],
    colors: [{ type: String }],
    language: { type: String, enum: ["hi", "en"], required: true },
    availableLanguages: [{ type: String }],
    media: { type: InviteMediaSchema, required: true },
    // Private storage key. select: false keeps it out of every normal query.
    finalFileKey: { type: String, select: false },
    slides: [{ type: InviteSlideSchema }],
    customisableFields: [{ type: String }],
    delivery: { type: InviteDeliverySchema },
    price: { type: Number },
    salePrice: { type: Number },
    saleEndsAt: { type: Date },
    currency: { type: String, default: "INR" },
    availability: { type: String, enum: ["InStock", "OutOfStock", "PreOrder"] },
    musicCredit: { type: InviteMusicCreditSchema },
    faqs: [{ type: InviteFaqSchema }],
    relatedTemplateIds: [{ type: Schema.Types.ObjectId, ref: "InviteTemplate" }],
    seoTitle: { type: String },
    seoDescription: { type: String },
    focusKeyword: { type: String },
    keywords: [{ type: String }],
    ogImage: { type: String },
    metaRobots: { type: String, default: "index, follow" },
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// slug is already indexed by unique: true
InviteTemplateSchema.index({ published: 1, categorySlugs: 1 });
InviteTemplateSchema.index({ published: 1, religionSlugs: 1 });

if ((mongoose.models as Record<string, unknown>)["InviteTemplate"]) {
  delete (mongoose.models as Record<string, unknown>)["InviteTemplate"];
}

const InviteTemplate: Model<IInviteTemplate> = mongoose.model<IInviteTemplate>(
  "InviteTemplate",
  InviteTemplateSchema
);
export default InviteTemplate;
