"use client";

import { useState } from "react";
import { submitContact } from "./actions";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(formData: FormData) {
    setStatus("sending");
    try {
      const result = await submitContact(formData);
      if (result.success) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg bg-green-50 border border-green-200 p-6 text-center">
        <p className="font-medium text-green-800">Thank you for your message.</p>
        <p className="text-sm text-green-700 mt-1">
          We’ll get back to you as soon as we can.
        </p>
      </div>
    );
  }

  return (
    <form action={handleSubmit} className="space-y-4 font-serif">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full rounded border border-gray-300 px-3 py-2 text-gray-800 focus:border-main-dark focus:outline-none focus:ring-1 focus:ring-main-dark"
          placeholder="Your name"
          disabled={status === "sending"}
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded border border-gray-300 px-3 py-2 text-gray-800 focus:border-main-dark focus:outline-none focus:ring-1 focus:ring-main-dark"
          placeholder="your@email.com"
          disabled={status === "sending"}
        />
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          className="w-full rounded border border-gray-300 px-3 py-2 text-gray-800 focus:border-main-dark focus:outline-none focus:ring-1 focus:ring-main-dark"
          placeholder="e.g. Wedding venue enquiry"
          disabled={status === "sending"}
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full rounded border border-gray-300 px-3 py-2 text-gray-800 focus:border-main-dark focus:outline-none focus:ring-1 focus:ring-main-dark resize-y"
          placeholder="How can we help?"
          disabled={status === "sending"}
        />
      </div>
      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong. Please try again or email us directly.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-md bg-[var(--color-accent)] px-4 py-3 text-sm font-medium text-white hover:opacity-90 transition disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
