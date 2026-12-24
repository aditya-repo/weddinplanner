import Link from "next/link";

const VendorBreadcrumb: React.FC<{ crumbs: { name: string; href?: string }[] }> = ({ crumbs }) => (
  <nav aria-label="Breadcrumb">
    <ol className="flex flex-wrap gap-2 pb-3 pt-5 text-xs text-gray-500 md:text-sm">
      {[{ name: "Home", href: "/" }, ...crumbs].map((crumb, i) => (
        <li key={crumb.name} className="flex gap-2">
          {i > 0 && <span aria-hidden="true">{">"}</span>}
          {crumb.href ? (
            <Link href={crumb.href} className="hover:text-main-dark">{crumb.name}</Link>
          ) : (
            <span aria-current="page" className="text-main-dark">{crumb.name}</span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

export default VendorBreadcrumb;
