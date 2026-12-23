/**
 * Price of every e-invite that has no price of its own in the database.
 * The offer really ends at `saleEndsAt`: after it the site shows and lists only the MRP.
 */
export const INVITE_DEFAULT_OFFER = {
  // Every published design can be ordered.
  availability: "InStock",
  price: 1499,
  salePrice: 399,
  saleEndsAt: "2026-12-31T23:59:59+05:30",
};

/** Can be changed on every design, on top of the template's own customisableFields. */
export const INVITE_ALWAYS_CUSTOMISABLE = ["Music and audio", "Text language"];
