import type { Metadata } from "next";
import Link from "next/link";
import { getStaticSiteUrl } from "@/lib/site-config";
import {
  shoppingGuideClusters,
  shoppingTopicHref,
} from "@/lib/shopping-guide";

const TITLE = "Indian Wedding Shopping Checklist | Bride, Groom & Decor";
const DESCRIPTION =
  "Indian wedding shopping checklist by category: what to buy for the bride, the groom, wedding decorations and gifts.";
const URL = `${getStaticSiteUrl()}/shopping-guide`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: "website", siteName: "Weddin Planner" },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function ShopPage() {
  return (
    <div className="md:mx-auto ml-0 mt-5 max-w-[1300px] px-4 py-6 pb-20">
      <h1 className="text-3xl md:text-4xl font-serif text-main-dark mb-2">
        Indian Wedding Shopping Checklist
      </h1>
      <p className="text-gray-600 mb-10 max-w-3xl">
        Browse bridal, groom, décor, and gift buying guides. Whether you&apos;re
        looking for premium designer collections or affordable alternatives, our
        guides help compare quality, price, durability, and style.
      </p>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {shoppingGuideClusters.map((cluster) => (
          <div key={cluster.slug}>
            <h2 className="text-lg font-semibold text-main-dark mb-2">
              {cluster.title}
            </h2>
            <p className="text-sm text-gray-600 mb-3">{cluster.description}</p>
            <ul className="space-y-2">
              {cluster.topics.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={shoppingTopicHref(item.slug)}
                    className="text-gray-600 hover:text-main-dark hover:underline"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
