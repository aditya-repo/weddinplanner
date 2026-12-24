"use client";

import { VendorErrorState } from "@/ui/vendors/vendor-states";

export default function VendorError() {
  return (
    <div className="mx-auto max-w-[1300px] px-4 py-10">
      <VendorErrorState retryHref="" />
    </div>
  );
}
