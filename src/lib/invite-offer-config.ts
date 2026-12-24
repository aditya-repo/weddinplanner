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

/** Every design can be ordered in these, whatever language its sample is in. */
export const INVITE_ORDER_LANGUAGES = ["en", "hi"];

/** Can be changed on every design, on top of the template's own customisableFields. */
export const INVITE_ALWAYS_CUSTOMISABLE = ["Music and audio", "Text language"];

/** WhatsApp number that takes orders: country code and number, digits only, e.g. "91XXXXXXXXXX". */
const INVITE_WHATSAPP_NUMBER = "";

/**
 * Opens a chat with the message typed in. Until the number is set there is no link on the live
 * site; on a developer's machine WhatsApp asks which contact to send it to.
 */
export function inviteWhatsappHref(message: string): string | null {
  if (!INVITE_WHATSAPP_NUMBER && process.env.NODE_ENV !== "development") return null;
  return `https://wa.me/${INVITE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
