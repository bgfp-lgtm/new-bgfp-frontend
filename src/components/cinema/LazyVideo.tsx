"use client";

import { useEffect, useRef } from "react";
import { lazyPoster } from "@/lib/lazyPoster";

/** Silent loop that only downloads and plays while it is on screen. */
export default function LazyVideo({
  src,
  poster,
  className = "",
}: {
  src: string;
  poster?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stopPoster = lazyPoster(el, poster);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return stopPoster;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (el.getAttribute("src") !== src) el.src = src;
          el.play().catch(() => {});
        } else el.pause();
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      stopPoster();
      io.disconnect();
    };
  }, [src, poster]);
  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
