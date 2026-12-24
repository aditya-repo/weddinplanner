import Image from "next/image";
import Link from "next/link";
import { dayOfMonth, getDates2027, getMonthMedia, month2027Path, months2027 } from "@/lib/muhurat-2027";

export type UpcomingMuhurat = { slug: string; name: string; days: string[] };

/** The next months that still have a wedding muhurat, counted from today in India. */
export function getUpcomingMuhurats(limit = 5): UpcomingMuhurat[] {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  return months2027
    .map((m) => ({
      slug: m.slug,
      name: `${m.name} 2027`,
      days: getDates2027(m.slug)
        .filter((d) => d.date >= today)
        .map((d) => String(dayOfMonth(d.date))),
    }))
    .filter((m) => m.days.length > 0)
    .slice(0, limit);
}

export default function UpcomingMuhuratCard({ month }: { month: UpcomingMuhurat }) {
  const { cover } = getMonthMedia(month.slug);
  return (
    <Link
      href={month2027Path(month.slug)}
      draggable={false}
      className="group my-2 flex h-[calc(100%-1rem)] flex-col rounded-lg border border-gray-200 bg-gray-100 shadow"
    >
      <Image
        src={cover.src}
        alt=""
        width={400}
        height={200}
        sizes="(min-width: 768px) 370px, 85vw"
        className="h-40 w-full rounded-t-lg object-cover"
      />
      <div className="px-3 py-3">
        <h3 className="text-lg text-gray-700 group-hover:text-main-dark">{month.name} Wedding Dates</h3>
        <p className="mt-1 text-sm text-gray-600">
          {month.days.length} shubh vivah {month.days.length === 1 ? "muhurat" : "muhurats"}
        </p>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`Dates in ${month.name}`}>
          {month.days.map((day) => (
            <li key={day} className="min-w-8 rounded bg-main-light px-1.5 py-1 text-center text-sm font-semibold text-main-dark">
              {day}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
