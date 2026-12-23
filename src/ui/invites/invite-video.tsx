"use client";

type Props = { src: string; poster: string; width: number; height: number; label: string };

/** Watermarked sample player without the browser's download button or save menu. */
export default function InviteVideo({ src, poster, width, height, label }: Props) {
  return (
    <video
      controls
      controlsList="nodownload"
      onContextMenu={(e) => e.preventDefault()}
      playsInline
      preload="none"
      poster={poster}
      width={width}
      height={height}
      aria-label={label}
      className="h-auto w-full rounded-md bg-black"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
