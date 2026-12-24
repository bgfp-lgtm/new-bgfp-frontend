"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import HeroPreview from "@/components/HeroPreview";

/**
 * Hero background: the poster paints first (and is the LCP image), the
 * video only loads once the page has finished loading, and never for people
 * on data saver or reduced motion. Clips are short and compressed, so phones
 * get them too.
 */
export default function HeroVideo({
  src,
  poster,
  preview,
  className = "",
}: {
  src?: string;
  poster?: string;
  /** Tiny inline copy of the poster, shown until it loads. */
  preview?: string;
  className?: string;
}) {
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (!src) return;
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (
      nav.connection?.saveData ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const start = () => setPlay(true);
    if (document.readyState === "complete") {
      const id = setTimeout(start, 200);
      return () => clearTimeout(id);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [src]);

  return (
    <div className="absolute inset-0">
      {preview && <HeroPreview desktop={preview} className={className} />}
      {poster && (
        <Image
          src={poster}
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover ${className}`}
        />
      )}
      {play && src && (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover ${className}`}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
