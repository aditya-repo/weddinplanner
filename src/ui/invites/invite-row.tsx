import Link from "next/link";
import type { InviteCard as InviteCardData } from "@/lib/invites";
import InviteCard from "./invite-card";
import InviteCarousel from "./invite-carousel";

type Props = { title: string; href?: string; cards: InviteCardData[] };

/** A titled, swipeable row of templates. */
export default function InviteRow({ title, href, cards }: Props) {
  return (
    <section className="mb-12">
      <h2 className="mb-5 text-xl font-semibold text-gray-800 md:text-2xl">
        {href ? (
          <Link href={href} className="hover:text-main-dark">
            {title}
          </Link>
        ) : (
          title
        )}
        {href && (
          <span className="ml-2 text-sm font-normal text-gray-500 md:text-base">
            {cards.length} {cards.length === 1 ? "design" : "designs"}
          </span>
        )}
      </h2>
      <InviteCarousel label={title}>
        {cards.slice(0, 8).map((card) => (
          <InviteCard key={card.slug} card={card} sizes="(min-width: 1024px) 270px, (min-width: 640px) 36vw, 62vw" />
        ))}
      </InviteCarousel>
      {href && cards.length > 4 && (
        <div className="mt-6 text-center">
          <Link
            href={href}
            className="inline-block w-full max-w-[330px] rounded border border-main-dark py-2.5 text-sm text-main-dark transition hover:bg-main-dark hover:text-white"
          >
            View all<span className="sr-only"> {title}</span> <span aria-hidden="true">›</span>
          </Link>
        </div>
      )}
    </section>
  );
}
