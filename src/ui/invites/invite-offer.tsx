"use client";

import { useEffect, useState } from "react";
import { discountPercent, formatInr } from "@/lib/invite-links";

type Props = { price: number; salePrice: number | null; saleEndsAt: string | null };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * MRP, offer price and a countdown to the offer's real end date (saleEndsAt in the database).
 * The timer never restarts: once it reaches zero only the MRP is shown.
 */
export default function InviteOffer({ price, salePrice, saleEndsAt }: Props) {
  // null until mounted, so the server HTML and the first browser render match.
  const [now, setNow] = useState<number | null>(null);
  const end = saleEndsAt ? new Date(saleEndsAt).getTime() : null;

  useEffect(() => {
    if (end === null) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [end]);

  const over = end !== null && now !== null && now >= end;
  if (!salePrice || salePrice >= price || over) {
    return <p className="mt-5 text-2xl font-semibold text-gray-800">{formatInr(price)}</p>;
  }

  const left = end !== null && now !== null ? Math.floor((end - now) / 1000) : null;
  const units: [string, string][] =
    left === null
      ? []
      : [
          ["Days", String(Math.floor(left / 86400))],
          ["Hours", pad(Math.floor(left / 3600) % 24)],
          ["Mins", pad(Math.floor(left / 60) % 60)],
          ["Secs", pad(left % 60)],
        ];

  return (
    <div className="mt-5 max-w-sm rounded-md bg-main-light px-4 py-3">
      <p className="flex flex-wrap items-baseline gap-x-3">
        <span className="text-3xl font-semibold text-gray-800">{formatInr(salePrice)}</span>
        <span className="text-gray-600">
          MRP <s>{formatInr(price)}</s>
        </span>
        <span className="font-semibold text-main-dark">{discountPercent(price, salePrice)}% off</span>
      </p>
      {saleEndsAt && (
        <>
          <p className="mt-2 text-sm text-gray-700">
            Limited-time offer, ends{" "}
            <time dateTime={saleEndsAt}>
              {new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(new Date(saleEndsAt))}
            </time>
          </p>
          <div role="timer" aria-label="Time left on this offer" className="mt-2 flex min-h-[52px] gap-2">
            {units.map(([label, value]) => (
              <span key={label} className="w-14 rounded bg-white py-1 text-center">
                <span className="block text-lg font-semibold tabular-nums text-main-dark">{value}</span>
                <span className="block text-xs text-gray-600">{label}</span>
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
