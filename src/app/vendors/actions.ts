"use server";

import { saveMarketplaceLead } from "@/lib/marketplace-leads";
import { getVendorCategory } from "@/lib/vendor-categories";

export type LeadState = { status: "idle" | "success" | "error"; message?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function submitMarketplaceLead(_prev: LeadState, form: FormData): Promise<LeadState> {
  const text = (name: string, max: number) => {
    const value = form.get(name);
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };
  const fail = (message: string): LeadState => ({ status: "error", message });

  // Hidden field that people never see; only bots fill it in.
  if (text("website", 200)) return fail("This request could not be sent.");

  const type = text("type", 20);
  if (type !== "notify" && type !== "business") return fail("This request could not be sent.");

  const email = text("email", 254).toLowerCase();
  if (!EMAIL.test(email)) return fail("Enter a valid email address.");

  const chosen = text("category", 40);
  const category = getVendorCategory(chosen) ? chosen : "all";

  try {
    if (type === "notify") {
      await saveMarketplaceLead({ type, email, category });
      return { status: "success", message: "Your email is saved. We will write to you when listings open." };
    }

    const businessName = text("businessName", 100);
    const contactName = text("contactName", 60);
    const city = text("city", 60);
    const phone = text("phone", 20);
    if (businessName.length < 2) return fail("Enter your business name.");
    if (contactName.length < 2) return fail("Enter your name.");
    if (city.length < 2) return fail("Enter your city.");
    if (category === "all") return fail("Choose a category.");
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) return fail("Enter a valid phone number.");

    await saveMarketplaceLead({ type, email, category, businessName, contactName, city, phone });
    return {
      status: "success",
      message: "Your details are saved. Our team will contact you. Your business is not listed until we have checked it.",
    };
  } catch (error) {
    console.error("[marketplace lead] not saved", error);
    return fail("We could not save your request. Please try again in a few minutes.");
  }
}
