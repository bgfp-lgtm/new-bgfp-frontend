"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "-=+*/\\<>#_:";

/**
 * Text that "decodes" from scrambled glyphs into the real words, left to
 * right. The real text is in the HTML from the start (for search engines,
 * screen readers and a fast first paint); the effect only runs after load
 * and is skipped for people who prefer reduced motion.
 */
export default function ScrambleText({
  text,
  duration = 900,
  delay = 0,
  className,
  trigger = "mount",
}: {
  text: string;
  duration?: number;
  delay?: number;
  className?: string;
  /** "mount" plays once on load; "view" plays when scrolled into view. */
  trigger?: "mount" | "view";
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Writes straight to the DOM: no React re-render per frame, so the page
    // stays responsive to taps and clicks while the text decodes.
    const setOut = (v: string) => {
      if (inner.current) inner.current.textContent = v;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOut(text);
      return;
    }
    let frame = 0;
    let timer = 0;
    const run = () => {
      const start = performance.now() + delay;
      const tick = (now: number) => {
        const t = Math.max(0, Math.min(1, (now - start) / duration));
        const shown = Math.floor(t * text.length);
        let s = text.slice(0, shown);
        for (let i = shown; i < text.length; i++)
          s +=
            text[i] === " "
              ? " "
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        setOut(s);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    if (trigger === "mount") {
      timer = window.setTimeout(run, 0);
    } else {
      const el = ref.current;
      if (!el) return;
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            io.disconnect();
            run();
          }
        },
        { threshold: 0.4 },
      );
      io.observe(el);
      return () => {
        io.disconnect();
        cancelAnimationFrame(frame);
      };
    }
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [text, duration, delay, trigger]);

  return (
    // One copy of the text in the HTML, so search engines and screen readers
    // read the real title; the scramble only runs for under a second.
    <span ref={ref} className={className}>
      <span ref={inner}>{text}</span>
    </span>
  );
}
