import Link from "next/link";

type Props = { href: string; className?: string; children: React.ReactNode };

/** A link, or plain text while the page behind it is not built yet (see liveHref in site-routes). */
export default function LiveLink({ href, className, children }: Props) {
  if (href.startsWith("/coming-soon")) return <span>{children}</span>;
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
