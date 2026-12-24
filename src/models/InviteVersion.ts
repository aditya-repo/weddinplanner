import mongoose, { Schema, Model } from "mongoose";
import type { IInviteFaq, IInviteMedia, IInviteSlide } from "./InviteTemplate";

/** One language version of an e-invite template, with its own page at /{language}/e-invites/template/{slug}. */
export interface IInviteVersion {
  /** Serial of the InviteTemplate this belongs to, e.g. "001". Price, offer and theme come from there. */
  serial: string;
  slug: string;
  /** Used in the URL and as the page language, e.g. "ta" or "bho". */
  language: string;
  title: string;
  h1: string;
  shortDescription: string;
  sections: { heading: string; text: string }[];
  slidesHeading: string;
  slides: IInviteSlide[];
  faqHeading: string;
  faqs: IInviteFaq[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  media: IInviteMedia;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const text = { type: String, required: true };
const InviteVersionSchema = new Schema<IInviteVersion>(
  {
    serial: text,
    slug: text,
    language: text,
    title: text,
    h1: text,
    shortDescription: text,
    sections: [{ _id: false, heading: String, text: String }],
    slidesHeading: text,
    slides: [{ _id: false, order: Number, heading: String, text: String }],
    faqHeading: text,
    faqs: [{ _id: false, question: String, answer: String }],
    seoTitle: text,
    seoDescription: text,
    keywords: [{ type: String }],
    media: {
      previewVideoUrl: text,
      thumbnailUrl: text,
      thumbnailAlt: text,
      width: { type: Number, required: true },
      height: { type: Number, required: true },
      durationSeconds: { type: Number, required: true },
      uploadDate: { type: Date, required: true },
    },
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);
InviteVersionSchema.index({ language: 1, slug: 1 }, { unique: true });
InviteVersionSchema.index({ serial: 1, language: 1 }, { unique: true });

const InviteVersion: Model<IInviteVersion> =
  (mongoose.models.InviteVersion as Model<IInviteVersion>) ??
  mongoose.model<IInviteVersion>("InviteVersion", InviteVersionSchema);
export default InviteVersion;
