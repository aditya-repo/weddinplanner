import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  size?: number;
  label?: ReactNode;
  className?: string;
  textClassName?: string;
  href?: string | null;
  priority?: boolean;
};

export default function BrandMark({
  size = 36,
  label = "Weddinplanner.com",
  className = "",
  textClassName = "",
  href = "/",
  priority = false,
}: Props) {
  const content = (
    <>
      <Image
        src="/logo.png"
        alt=""
        width={size}
        height={size}
        className="object-contain shrink-0"
        style={{ width: size, height: size }}
        priority={priority}
      />
      {label ? <span className={textClassName}>{label}</span> : null}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}
        aria-label="Weddinplanner.com home"
      >
        {content}
      </Link>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      {content}
    </span>
  );
}
