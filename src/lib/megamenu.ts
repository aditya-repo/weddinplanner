import connectDB from "@/lib/db";
import Megamenu, { IMegamenu, IMegamenuItem } from "@/models/Megamenu";

export type MegamenuType = {
  id: string;
  categories: IMegamenuItem[];
  trendingCategories: IMegamenuItem[];
  createdAt: string;
  updatedAt: string;
};

function toMegamenuType(doc: IMegamenu): MegamenuType {
  return {
    id: doc._id?.toString() ?? "",
    categories: doc.categories ?? [],
    trendingCategories: doc.trendingCategories ?? [],
    createdAt: doc.createdAt?.toISOString?.() ?? "",
    updatedAt: doc.updatedAt?.toISOString?.() ?? "",
  };
}

export async function getMegamenu(): Promise<MegamenuType | null> {
  await connectDB();
  const megamenu = await Megamenu.findOne().lean();
  if (!megamenu) return null;
  return toMegamenuType(megamenu as IMegamenu);
}
