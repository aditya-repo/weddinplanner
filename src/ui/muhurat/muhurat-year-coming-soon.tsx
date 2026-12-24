import type { Metadata } from "next";
import Link from "next/link";
import { MUHURAT_BASE_PATH } from "@/lib/muhurat-links";

type Props = {
  year: string;
};

export function generateMuhuratYearComingSoonMetadata(year: string): Metadata {
  return {
    title: `${year} Wedding Dates | Coming Soon | Weddin Planner`,
    description: `Auspicious wedding dates and Vivah Muhurat calendar for ${year} is coming soon. Check back later or explore the 2027 muhurat calendar.`,
    robots: "noindex, follow",
  };
}

export default function MuhuratYearComingSoon({ year }: Props) {
  return (
    <div className="min-h-screen bg-main-lighter flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center">
        <div className="mb-6">
          <span className="inline-block rounded-full bg-main-light px-4 py-1.5 text-sm font-medium text-main-dark">
            Coming Soon
          </span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-normal text-main-dark mb-4">
          <span className="block text-2xl md:text-3xl text-gray-600 mb-1">
            {year} Wedding Dates
          </span>
          is on its way
        </h1>
        <p className="text-gray-600 mb-8">
          We&apos;re preparing the complete Vivah Muhurat calendar for {year}.
          Meanwhile, explore the 2027 wedding dates or browse more muhurat
          guides.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href={`${MUHURAT_BASE_PATH}/2027`}
            className="inline-block rounded-md bg-main-dark px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 transition"
          >
            View 2027 Wedding Dates
          </Link>
          <Link
            href={MUHURAT_BASE_PATH}
            className="inline-block rounded-md border border-gray-400 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
          >
            Muhurat & Calendar
          </Link>
        </div>
      </div>
    </div>
  );
}
