"use client";

import { useEffect, useRef, useState } from "react";
import HeroPreview from "@/components/HeroPreview";
import { reelPreview } from "@/data/previews/reel";

// Homepage background: a reel cut from our own films (Ferrari, Hollywood
// Manor, the BGFP showreel, Porsche, Colours of Winter and C1113). Phones get
// a separate vertical cut so every shot stays centred in a tall frame.
const reel = {
  desktop: {
    video: "/home/reel-desktop.mp4",
    poster: "/home/reel-desktop.webp",
  },
  mobile: { video: "/home/reel-mobile.mp4", poster: "/home/reel-mobile.webp" },
};

export default function HomeReel() {
  const [src, setSrc] = useState<string | null>(null);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (
      nav.connection?.saveData ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    // Load the reel once the page itself has loaded, so the poster and text
    // keep the bandwidth first.
    const start = () =>
      setSrc(
        window.matchMedia("(max-aspect-ratio: 1/1)").matches
          ? reel.mobile.video
          : reel.desktop.video,
      );
    if (document.readyState === "complete") {
      const id = setTimeout(start, 150);
      return () => clearTimeout(id);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return (
    <div className="absolute inset-0">
      <HeroPreview {...reelPreview} />
      <picture>
        <source media="(max-aspect-ratio: 1/1)" srcSet={reel.mobile.poster} />
        <img
          src={reel.desktop.poster}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </picture>
      {src && (
        <video
          ref={ref}
          key={src}
          src={src}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-1000"
          onPlaying={(e) => e.currentTarget.classList.remove("opacity-0")}
        />
      )}
    </div>
  );
}
