import Link from "next/link";
import { MUHURAT_BASE_PATH } from "@/lib/muhurat-links";

export type MuhuratBreadcrumbCrumb = {
  label: string;
  href?: string;
};

type Props = {
  crumbs: MuhuratBreadcrumbCrumb[];
};

export default function MuhuratBreadcrumb({ crumbs }: Props) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6 truncate text-sm text-gray-500"
    >
      <ol className="inline-flex max-w-full items-center gap-x-1.5">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li
              key={`${crumb.label}-${index}`}
              className="inline-flex items-center gap-x-1.5"
            >
              {index > 0 && (
                <span aria-hidden="true" className="text-gray-400">
                  &gt;
                </span>
              )}
              {crumb.href && !isLast ? (
                <Link
                  href={crumb.href}
                  className="capitalize hover:text-main-dark hover:underline"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span
                  className="capitalize text-gray-700"
                  aria-current={isLast ? "page" : undefined}
                >
                  {crumb.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

const homeCrumb: MuhuratBreadcrumbCrumb = { label: "Home", href: "/" };

export const hubBreadcrumbs: MuhuratBreadcrumbCrumb[] = [
  homeCrumb,
  { label: "Muhurat" },
];

export function yearBreadcrumbs(year: string | number): MuhuratBreadcrumbCrumb[] {
  return [
    homeCrumb,
    { label: "Muhurat", href: MUHURAT_BASE_PATH },
    { label: String(year) },
  ];
}

export function monthBreadcrumbs(
  year: string | number,
  monthSlug: string
): MuhuratBreadcrumbCrumb[] {
  return [
    homeCrumb,
    { label: "Muhurat", href: MUHURAT_BASE_PATH },
    { label: String(year), href: `${MUHURAT_BASE_PATH}/${year}` },
    { label: monthSlug },
  ];
}
