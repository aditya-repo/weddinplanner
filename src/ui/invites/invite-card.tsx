import Image from "next/image";
import Link from "next/link";
import type { InviteCard as InviteCardData } from "@/lib/invites";
import { formatInr, inviteClock, inviteTemplatePath } from "@/lib/invite-links";

type Props = { card: InviteCardData; sizes?: string; showDescription?: boolean };

/** One template in a row or grid. The image is lazy-loaded; the video plays on the product page. */
export default function InviteCard({
  card,
  sizes = "(min-width: 1024px) 290px, (min-width: 640px) 33vw, 50vw",
  showDescription = false,
}: Props) {
  return (
    <Link href={inviteTemplatePath(card.slug)} className="group block" draggable={false}>
      <div className="relative aspect-[5/7] overflow-hidden rounded-md bg-main-light">
        <Image
          src={card.thumbnailUrl}
          alt={card.thumbnailAlt}
          fill
          sizes={sizes}
          quality={65}
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
        <span className="absolute right-2 top-2 rounded-sm bg-black/85 px-1.5 py-0.5 text-xs font-semibold text-white">
          <span aria-hidden="true">▶ </span>
          <span className="sr-only">Video length </span>
          {inviteClock(card.durationSeconds)}
        </span>
      </div>
      <h3 className="mt-3 text-base font-semibold text-gray-800 group-hover:text-main-dark">
        {card.title}
      </h3>
      {(card.salePrice || card.price) && (
        <p className="text-sm font-semibold text-gray-800">
          {formatInr(card.salePrice || card.price || 0)}
          {card.salePrice && card.price && card.price > card.salePrice && (
            <s className="ml-1.5 font-normal text-gray-500">{formatInr(card.price)}</s>
          )}
        </p>
      )}
      {showDescription && <p className="mt-1 text-sm text-gray-600">{card.shortDescription}</p>}
    </Link>
  );
}
