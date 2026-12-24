"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Google Maps embed that loads only as the visitor nears it. The browser's
 * own lazy loading starts far too early on phones, so the map's scripts
 * slowed the page down before anyone could see it.
 */
export default function LazyMap({
  src,
  title,
  className,
}: {
  src: string;
  title: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-full w-full bg-neutral-900">
      {near && (
        <iframe
          title={title}
          src={src}
          style={{ border: 0 }}
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className={className}
        />
      )}
    </div>
  );
}
