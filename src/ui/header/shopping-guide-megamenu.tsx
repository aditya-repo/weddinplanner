"use client";

import Link from "next/link";
import {
  shoppingGuideClusters,
  shoppingTopicHref,
} from "@/lib/shopping-guide";
import { megamenuColumnBg } from "./megamenu-column-bg";

export default function ShoppingGuideMegamenu() {
  return (
    <div className="w-[920px] max-h-[70vh] overflow-y-auto bg-white text-gray-700 grid grid-cols-4 text-sm shadow-lg">
      {shoppingGuideClusters.map((cluster, index) => (
        <div
          key={cluster.slug}
          className={`flex flex-col px-5 py-4 ${megamenuColumnBg(index)}`}
        >
          <p className="font-semibold text-main-dark mb-0.5">{cluster.title}</p>
          {cluster.topics.map((item) => (
            <Link
              key={item.slug}
              href={shoppingTopicHref(item.slug)}
              className="hover:underline hover:text-main-dark"
            >
              <p className="mb-1">{item.name}</p>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
