"use client";

import { useEffect, useRef } from "react";
import { backgrounds, PAGE_WIDTH, type Background } from "@/lib/biodata/backgrounds";
import { drawBackground } from "@/lib/biodata/draw";

const THUMB = { width: 144, height: 204 };

function Thumbnail({ background }: { background: Background }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(THUMB.width / PAGE_WIDTH, 0, 0, THUMB.width / PAGE_WIDTH, 0, 0);
    drawBackground(ctx, background);
  }, [background]);

  const size = "h-[102px] w-[72px] rounded-sm";
  if (background.image) {
    // eslint-disable-next-line @next/next/no-img-element -- a small preview of the same file the page is drawn with
    return <img src={background.image} alt="" loading="lazy" className={`${size} object-cover`} />;
  }
  return <canvas ref={ref} width={THUMB.width} height={THUMB.height} aria-hidden="true" className={size} />;
}

export default function BackgroundPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {backgrounds.map((b) => (
        <button
          key={b.id}
          type="button"
          aria-pressed={value === b.id}
          onClick={() => onChange(b.id)}
          className={`shrink-0 rounded-md border-2 bg-white p-1 text-center text-xs ${
            value === b.id ? "border-main-dark font-semibold text-main-dark" : "border-gray-200 text-gray-600 hover:border-gray-400"
          }`}
        >
          <Thumbnail background={b} />
          <span className="mt-1 block w-[72px] truncate">{b.name}</span>
        </button>
      ))}
    </div>
  );
}
