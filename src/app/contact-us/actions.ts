"use server";

export type SubmitResult = { success: true } | { success: false; error?: string };

export async function submitContact(formData: FormData): Promise<SubmitResult> {
  const name = formData.get("name")?.toString()?.trim();
  const email = formData.get("email")?.toString()?.trim();
  const subject = formData.get("subject")?.toString()?.trim();
  const message = formData.get("message")?.toString()?.trim();

  if (!name || !email || !message) {
    return { success: false, error: "Name, email, and message are required." };
  }

  // Optional: add email sending (e.g. nodemailer, Resend, SendGrid) or save to DB here
  // For now we just validate and return success so the form shows a thank-you message
  if (process.env.NODE_ENV === "development") {
    console.log("[Contact form]", { name, email, subject, message });
  }

  return { success: true };
}
