import Link from "next/link";
import { MUHURAT_BASE_PATH } from "@/lib/muhurat-links";
import UpcomingMuhuratCard, { getUpcomingMuhurats } from "@/ui/main-page/upcoming-muhurat";
import Carousel from "@/ui/reusable/carousel";

/** Closing section of the muhurat pages: the next months that have wedding dates. */
export default function UpcomingMuhuratSection() {
  const muhurats = getUpcomingMuhurats();
  if (muhurats.length === 0) return null;

  return (
    <section aria-labelledby="upcoming-muhurats" className="mt-10 border-t border-gray-200 pt-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 id="upcoming-muhurats" className="text-2xl text-main-dark">
          Upcoming Wedding Muhurats
        </h2>
        <Link href={`${MUHURAT_BASE_PATH}/2027`} className="shrink-0 text-sm text-main-dark hover:underline">
          View all
        </Link>
      </div>
      <Carousel desktop={2.4} mobile={1.2} initialSize={2.4}>
        {muhurats.map((month) => (
          <UpcomingMuhuratCard key={month.slug} month={month} />
        ))}
      </Carousel>
    </section>
  );
}
