export type ShoppingTopic = {
  name: string;
  slug: string;
};

export type ShoppingCluster = {
  title: string;
  slug: string;
  description: string;
  topics: ShoppingTopic[];
};

export const SHOPPING_GUIDE_BASE = "/shopping-guide";

export const shoppingGuideClusters: ShoppingCluster[] = [
  {
    title: "Bridal Shopping",
    slug: "bridal-shopping",
    description: "Everything a bride needs before the wedding.",
    topics: [
      { name: "Bridal Lehengas", slug: "bridal-lehengas" },
      { name: "Wedding Sarees", slug: "wedding-sarees" },
      { name: "Reception Gowns", slug: "reception-gowns" },
      { name: "Engagement Outfits", slug: "engagement-outfits" },
      { name: "Bridal Footwear", slug: "bridal-footwear" },
      { name: "Bridal Jewellery", slug: "bridal-jewellery" },
      { name: "Makeup Kits", slug: "makeup-kits" },
      { name: "Hair Accessories", slug: "hair-accessories" },
      { name: "Bridal Handbags", slug: "bridal-handbags" },
      { name: "Wedding Perfumes", slug: "wedding-perfumes" },
      { name: "Bridal Skincare", slug: "bridal-skincare" },
      { name: "Bridal Emergency Kit", slug: "bridal-emergency-kit" },
      { name: "Bridal Lingerie", slug: "bridal-lingerie" },
      { name: "Wedding Robes", slug: "wedding-robes" },
      { name: "Mehendi Accessories", slug: "mehendi-accessories" },
    ],
  },
  {
    title: "Groom Shopping",
    slug: "groom-shopping",
    description:
      "Modern weddings are giving equal importance to groom fashion.",
    topics: [
      { name: "Sherwanis", slug: "sherwanis" },
      { name: "Indo-Western Outfits", slug: "indo-western-outfits" },
      { name: "Suits", slug: "suits" },
      { name: "Tuxedos", slug: "tuxedos" },
      { name: "Wedding Shoes", slug: "wedding-shoes" },
      { name: "Watches", slug: "watches" },
      { name: "Pocket Squares", slug: "pocket-squares" },
      { name: "Safas", slug: "safas" },
      { name: "Brooches", slug: "brooches" },
      { name: "Groom Perfumes", slug: "groom-perfumes" },
      { name: "Groom Grooming Kits", slug: "groom-grooming-kits" },
      { name: "Beard Care Products", slug: "beard-care-products" },
      { name: "Wedding Accessories", slug: "wedding-accessories" },
    ],
  },
  {
    title: "Wedding Decorations",
    slug: "wedding-decorations",
    description:
      "Choosing the right décor products can completely transform your venue.",
    topics: [
      { name: "Artificial Flowers", slug: "artificial-flowers" },
      { name: "Fairy Lights", slug: "fairy-lights" },
      { name: "Candles", slug: "candles" },
      { name: "Centerpieces", slug: "centerpieces" },
      { name: "Welcome Boards", slug: "welcome-boards" },
      { name: "Floral Decorations", slug: "floral-decorations" },
      { name: "Table Décor", slug: "table-decor" },
      { name: "Stage Décor", slug: "stage-decor" },
      { name: "Wedding Backdrops", slug: "wedding-backdrops" },
      { name: "Mandap Décor", slug: "mandap-decor" },
      { name: "DIY Decoration Ideas", slug: "diy-decoration-ideas" },
    ],
  },
  {
    title: "Wedding Gifts",
    slug: "wedding-gifts",
    description:
      "Finding meaningful gifts becomes easier with categorized recommendations.",
    topics: [
      { name: "Gifts for the Bride", slug: "gifts-for-the-bride" },
      { name: "Gifts for the Groom", slug: "gifts-for-the-groom" },
      { name: "Parents", slug: "gifts-for-parents" },
      { name: "Bridesmaids", slug: "gifts-for-bridesmaids" },
      { name: "Groomsmen", slug: "gifts-for-groomsmen" },
      { name: "Wedding Favors", slug: "wedding-favors" },
      { name: "Luxury Gifts", slug: "luxury-gifts" },
      { name: "Personalized Gifts", slug: "personalized-gifts" },
      { name: "Budget-Friendly Gifts", slug: "budget-friendly-gifts" },
      { name: "Return Gifts", slug: "return-gifts" },
    ],
  },
];

export function shoppingTopicHref(slug: string) {
  return `${SHOPPING_GUIDE_BASE}/${slug}`;
}
