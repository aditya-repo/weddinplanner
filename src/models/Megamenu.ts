import mongoose, { Schema, Model } from "mongoose";

export interface IMegamenuItem {
  id: string;
  name: string;
  slug: string;
  order: number;
}

export interface IMegamenu {
  _id?: string;
  categories: IMegamenuItem[];
  trendingCategories: IMegamenuItem[];
  createdAt: Date;
  updatedAt: Date;
}

const MegamenuItemSchema = new Schema<IMegamenuItem>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    slug: { type: String, required: true },
    order: { type: Number, required: true },
  },
  { _id: false }
);

const MegamenuSchema = new Schema<IMegamenu>(
  {
    categories: { type: [MegamenuItemSchema], default: [] },
    trendingCategories: { type: [MegamenuItemSchema], default: [] },
  },
  { timestamps: true }
);

if (mongoose.models.Megamenu) {
  delete (mongoose.models as Record<string, unknown>)["Megamenu"];
}

const Megamenu: Model<IMegamenu> = mongoose.model<IMegamenu>("Megamenu", MegamenuSchema);
export default Megamenu;
