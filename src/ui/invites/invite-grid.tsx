"use client";

import { useEffect, useState } from "react";
import type { InviteCard as InviteCardData } from "@/lib/invites";
import { compareInviteLanguages, inviteLanguageName } from "@/lib/invite-links";
import InviteCard from "./invite-card";

const FILTERS = ["language", "theme", "sort"] as const;
type Filters = Record<(typeof FILTERS)[number], string>;
const EMPTY: Filters = { language: "", theme: "", sort: "" };

/**
 * Every card is in the server HTML. Filters work on top of it and are kept in the
 * query string (?language=hi&sort=new); the page canonical never includes them.
 */
export default function InviteGrid({ cards }: { cards: InviteCardData[] }) {
  const [filters, setFilters] = useState<Filters>(EMPTY);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    if (FILTERS.some((key) => query.get(key))) {
      setFilters({
        language: query.get("language") ?? "",
        theme: query.get("theme") ?? "",
        sort: query.get("sort") ?? "",
      });
    }
  }, []);

  const change = (key: keyof Filters, value: string) => {
    const next = { ...filters, [key]: value };
    setFilters(next);
    const query = new URLSearchParams(window.location.search);
    if (value) query.set(key, value);
    else query.delete(key);
    const qs = query.toString();
    window.history.replaceState(null, "", window.location.pathname + (qs ? `?${qs}` : ""));
  };

  const languages = [...new Set(cards.flatMap((c) => c.sampleLanguages))].sort(compareInviteLanguages);
  const themes = [...new Set(cards.map((c) => c.theme).filter(Boolean))].sort();
  const priceOf = (c: InviteCardData) => c.salePrice || c.price;
  const hasPrices = new Set(cards.map(priceOf)).size > 1;

  const shown = cards.filter(
    (c) =>
      (!filters.language || c.sampleLanguages.includes(filters.language)) &&
      (!filters.theme || c.theme === filters.theme)
  );
  if (filters.sort === "new") shown.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (filters.sort === "name") shown.sort((a, b) => a.title.localeCompare(b.title));
  if (filters.sort === "price") shown.sort((a, b) => (priceOf(a) ?? Infinity) - (priceOf(b) ?? Infinity));

  const select = (key: keyof Filters, label: string, options: [string, string][]) => (
    <label className="flex items-center gap-2 text-sm text-gray-600">
      {label}
      <select
        value={filters[key]}
        onChange={(e) => change(key, e.target.value)}
        className="rounded border border-gray-300 bg-white px-2 py-1.5 text-gray-800"
      >
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <>
      {cards.length > 1 && (
        <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          {languages.length > 1 &&
            select("language", "Sample language", [
              ["", "All"],
              ...languages.map((l): [string, string] => [l, inviteLanguageName(l)]),
            ])}
          {themes.length > 1 &&
            select("theme", "Theme", [["", "All"], ...themes.map((t): [string, string] => [t, t])])}
          {select("sort", "Sort by", [
            ["", "Featured"],
            ["new", "Newest"],
            ["name", "Name A–Z"],
            ...(hasPrices ? ([["price", "Price: low to high"]] as [string, string][]) : []),
          ])}
          <p className="text-sm text-gray-500" aria-live="polite">
            {shown.length} {shown.length === 1 ? "design" : "designs"}
          </p>
        </div>
      )}
      {shown.length > 0 ? (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
          {shown.map((card) => (
            <li key={card.slug}>
              <InviteCard card={card} showDescription />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-600">
          No design matches these filters.{" "}
          <button
            type="button"
            className="text-main-dark underline"
            onClick={() => {
              setFilters(EMPTY);
              window.history.replaceState(null, "", window.location.pathname);
            }}
          >
            Clear filters
          </button>
        </p>
      )}
    </>
  );
}
