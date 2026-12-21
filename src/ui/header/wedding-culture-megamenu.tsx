import Link from "next/link";
import { getWeddingCultureMenu } from "@/lib/wedding-culture";
import { megamenuColumnBg } from "./megamenu-column-bg";

export default async function WeddingCultureMegamenu() {
  const menu = await getWeddingCultureMenu();

  return (
    <div className="w-[1000px] max-h-[70vh] overflow-y-auto bg-white text-gray-700 grid grid-cols-5 text-sm shadow-lg">
      {menu.map((column, index) => (
        <div
          key={column.label}
          className={`flex flex-col px-5 py-4 ${megamenuColumnBg(index)}`}
        >
          <p className="font-semibold text-main-dark mb-0.5">{column.label}</p>
          {column.items.map((item) =>
            item.href ? (
              <Link
                key={item.label}
                href={item.href}
                className="hover:underline hover:text-main-dark"
              >
                <p className="mb-1">{item.label}</p>
              </Link>
            ) : (
              <p key={item.label} className="mb-1 text-gray-400">
                {item.label}
              </p>
            )
          )}
        </div>
      ))}
    </div>
  );
}
