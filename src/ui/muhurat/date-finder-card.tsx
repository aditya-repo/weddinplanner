import Link from "next/link";
import { WEDDING_DATE_FINDER_PATH } from "@/lib/muhurat-links";

/** Invites muhurat readers to the Wedding Date Finder. The whole card is one link. */
export default function DateFinderCard() {
  return (
    <Link
      href={WEDDING_DATE_FINDER_PATH}
      className="group flex flex-col gap-4 rounded-lg border border-main-dark bg-main-light p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
    >
      <span>
        <span className="block text-lg font-semibold text-main-dark">Find your 2027 wedding date</span>
        <span className="mt-1 block text-sm text-gray-700">
          Enter both birth details to see which muhurats suit you as a couple. Free, in Hindi and English.
        </span>
      </span>
      <span className="shrink-0 rounded-md bg-main-dark px-5 py-3 text-center font-semibold text-white group-hover:bg-main-darker">
        Find our dates
      </span>
    </Link>
  );
}
