import Link from "next/link";

export default function InviteBreadcrumb({ crumbs }: { crumbs: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-500">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {crumbs.map((c, i) => (
          <li key={c.name} className="flex items-center gap-x-2">
            {i > 0 && <span aria-hidden="true">›</span>}
            {c.href ? (
              <Link href={c.href} className="hover:text-main-dark">
                {c.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-gray-600">
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
