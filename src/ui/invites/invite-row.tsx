import Link from "next/link";
import type { InviteCard as InviteCardData } from "@/lib/invites";
import InviteCard from "./invite-card";

type Props = { title: string; href?: string; cards: InviteCardData[] };

/** A titled row of templates that scrolls sideways when it does not fit. */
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
      <ul className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 md:gap-5">
        {cards.slice(0, 8).map((card) => (
          <li key={card.slug} className="w-[44vw] shrink-0 snap-start sm:w-[220px] lg:w-[270px]">
            <InviteCard card={card} sizes="(min-width: 1024px) 270px, (min-width: 640px) 220px, 44vw" />
          </li>
        ))}
      </ul>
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
