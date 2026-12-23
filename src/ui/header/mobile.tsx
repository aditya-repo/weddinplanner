"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import MobileNavBar from "./_mobile_nav";
import MobileCities from "./_mobile_cities";
import BrandMark from "@/ui/brand-mark";
import HeaderBrandText from "./header-brand-text";
import type { WeddingCultureMenu } from "@/lib/wedding-culture-megamenu";

const MobileView: React.FC<{ cultureMenu?: WeddingCultureMenu }> = ({
  cultureMenu,
}) => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="flex justify-center">
      <div className="relative flex w-full justify-between py-2 px-4 text-white bg-main-dark">
        <div className="flex items-center gap-4">
          <div>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="cursor-pointer"
            >
              <FontAwesomeIcon
                icon={open ? faXmark : faBars}
                className="w-6 text-3xl pt-1"
              />
            </button>

            {open && (
              <div className="fixed inset-0 z-10">
                <button
                  type="button"
                  aria-label="Close menu"
                  className="absolute inset-0 w-full h-full cursor-pointer bg-black/40"
                  onClick={() => setOpen(false)}
                />
                <div
                  className="w-72 bg-white h-full fixed left-0 top-0 z-20 shadow-lg overflow-y-auto"
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest("a")) {
                      setOpen(false);
                    }
                  }}
                >
                  <MobileNavBar cultureMenu={cultureMenu} />
                </div>
              </div>
            )}
          </div>

          <BrandMark
            size={32}
            priority
            label={<HeaderBrandText />}
            textClassName="flex py-1"
          />
        </div>

        <div className="flex gap-2">
          <MobileCities />
        </div>
      </div>
    </div>
  );
};

export default MobileView;
