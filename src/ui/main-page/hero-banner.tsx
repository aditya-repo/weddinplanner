"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const BANNER_IMAGE =
  "https://cdn.weddinplanner.com/blogs/1798040970603-home-banner-palace.webp";
const BANNER_VIDEO =
  "https://cdn.weddinplanner.com/blogs/1798040972229-home-banner-palace.mp4";

/**
 * Home page banner. The image is always rendered (fast first paint, phones,
 * reduced motion); from 768px wide a silent looping video of the same scene
 * fades in over it once it is actually playing.
 */
export default function HeroBanner() {
  const [showVideo, setShowVideo] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)"
    );
    const update = () => {
      setShowVideo(query.matches);
      if (!query.matches) setPlaying(false);
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <>
      <Image
        src={BANNER_IMAGE}
        alt="Flower-decorated wedding mandap on a lakeside palace terrace at sunset"
        className="object-cover"
        fill
        sizes="100vw"
        priority
      />
      {showVideo && (
        <video
          src={BANNER_VIDEO}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            playing ? "opacity-100" : "opacity-0"
          }`}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onTimeUpdate={() => setPlaying(true)}
        />
      )}
    </>
  );
}
