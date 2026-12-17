"use client";

import { useState } from "react";
import { FaShare } from "react-icons/fa";

/**
 * Shares the current post with the device's share sheet, or copies its link
 * where sharing isn't supported.
 */
export default function ShareButton({
  title,
  label = "Share",
  className,
}: {
  title: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // The user closed the share sheet.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  return (
    <button type="button" onClick={share} className={className}>
      <FaShare className="h-4 w-4" aria-hidden="true" />
      <span aria-live="polite">{copied ? "Link copied" : label}</span>
    </button>
  );
}
