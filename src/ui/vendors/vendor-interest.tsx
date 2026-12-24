"use client";

import { startTransition, useActionState, useState } from "react";
import Link from "next/link";
import { submitMarketplaceLead, type LeadState } from "@/app/vendors/actions";
import { vendorCategories } from "@/lib/vendor-categories";

type Mode = "notify" | "business";

const field =
  "w-full rounded border border-gray-300 bg-white px-3 py-2 text-gray-800 focus:border-main-dark focus:outline-none focus:ring-1 focus:ring-main-dark";
const label = "mb-1 block text-sm font-medium text-gray-700";

/** "Notify Me" and "Register Your Business". Both save to the database through a server action. */
export default function VendorInterest({ category, modes = ["notify", "business"] }: { category?: string; modes?: Mode[] }) {
  const [open, setOpen] = useState<Mode | null>(null);
  const names: Record<Mode, string> = { notify: "Notify Me", business: "Register Your Business" };

  return (
    <div>
      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        {modes.map((mode, i) => (
          <button
            key={mode}
            type="button"
            aria-expanded={open === mode}
            aria-controls="vendor-interest-form"
            onClick={() => setOpen(open === mode ? null : mode)}
            className={`cursor-pointer rounded-md border border-main-dark px-5 py-2.5 text-sm font-medium transition ${
              i === 0 && modes.length > 1 ? "bg-main-dark text-white hover:opacity-90" : "bg-white text-main-dark hover:bg-main-light"
            }`}
          >
            {names[mode]}
          </button>
        ))}
      </div>
      <div id="vendor-interest-form">{open && <InterestForm key={open} mode={open} category={category} />}</div>
    </div>
  );
}

function InterestForm({ mode, category }: { mode: Mode; category?: string }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitMarketplaceLead, { status: "idle" });
  const [values, setValues] = useState<Record<string, string>>({ category: category ?? "" });
  const bind = (name: string) => ({
    id: `lead-${name}`,
    name,
    value: values[name] ?? "",
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setValues((v) => ({ ...v, [name]: e.target.value })),
    className: field,
  });

  if (state.status === "success") {
    return (
      <p role="status" className="mx-auto mt-5 max-w-md rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">
        {state.message}
      </p>
    );
  }

  return (
    <form
      // Not passed as `action`: React would then clear the fields after a failed submit.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      className="mx-auto mt-5 max-w-md space-y-4 rounded-lg border border-gray-200 bg-white p-5 text-left"
    >
      <input type="hidden" name="type" value={mode} />
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {mode === "business" && (
        <>
          <div>
            <label htmlFor="lead-businessName" className={label}>Business name</label>
            <input {...bind("businessName")} required minLength={2} maxLength={100} autoComplete="organization" />
          </div>
          <div>
            <label htmlFor="lead-category" className={label}>Category</label>
            <select {...bind("category")} required>
              <option value="">Choose a category</option>
              {vendorCategories.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="lead-contactName" className={label}>Your name</label>
            <input {...bind("contactName")} required minLength={2} maxLength={60} autoComplete="name" />
          </div>
          <div>
            <label htmlFor="lead-city" className={label}>City</label>
            <input {...bind("city")} required minLength={2} maxLength={60} autoComplete="address-level2" />
          </div>
          <div>
            <label htmlFor="lead-phone" className={label}>Phone</label>
            <input {...bind("phone")} type="tel" required maxLength={20} autoComplete="tel" />
          </div>
        </>
      )}
      {mode === "notify" && <input type="hidden" name="category" value={category ?? "all"} />}
      <div>
        <label htmlFor="lead-email" className={label}>Email</label>
        <input {...bind("email")} type="email" required maxLength={254} autoComplete="email" />
      </div>
      {state.status === "error" && (
        <p role="alert" className="text-sm text-red-600">{state.message}</p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full cursor-pointer rounded-md bg-main-dark px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? "Sending..." : mode === "notify" ? "Notify Me" : "Send Details"}
      </button>
      <p className="text-xs text-gray-500">
        We use these details only to contact you about vendor listings. See our{" "}
        <Link href="/privacy" className="underline hover:text-main-dark">Privacy Policy</Link>.
      </p>
    </form>
  );
}
