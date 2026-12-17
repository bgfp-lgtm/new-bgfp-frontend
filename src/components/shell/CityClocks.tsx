"use client";

import { useEffect, useState } from "react";

const cities = [
  { name: "London", zone: "Europe/London" },
  { name: "New Delhi", zone: "Asia/Kolkata" },
];

/** Live local time in our two studio cities. Rendered after mount only. */
export default function CityClocks() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-wrap gap-x-12 gap-y-4">
      {cities.map((city) => (
        <div key={city.zone} className="min-w-[140px]">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-red-500">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
            {city.name}
          </div>
          <div className="mt-1 font-mono text-sm tabular-nums text-neutral-400">
            {now
              ? now.toLocaleTimeString("en-GB", {
                  timeZone: city.zone,
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })
              : "--:--:--"}
          </div>
        </div>
      ))}
    </div>
  );
}
