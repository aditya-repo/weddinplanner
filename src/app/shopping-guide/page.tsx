import Link from "next/link";
import {
  shoppingGuideClusters,
  shoppingTopicHref,
} from "@/lib/shopping-guide";

export default function ShopPage() {
  return (
    <div className="md:mx-auto ml-0 mt-5 max-w-[1300px] px-4 py-6 pb-20">
      <h1 className="text-3xl md:text-4xl font-serif text-main-dark mb-2">
        Shopping Guide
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
