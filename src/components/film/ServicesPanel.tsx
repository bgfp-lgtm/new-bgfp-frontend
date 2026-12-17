import type { ReactNode } from "react";

/**
 * Dark framed panel for the sub-service cards on the service pages. Same
 * frame, colours and type as the Featured Projects showcase, so the pages
 * read as one system.
 */
export default function ServicesPanel({
  eyebrow = "What we offer",
  title,
  subtitle,
  badge,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle: ReactNode;
  badge?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="w-full bg-white px-3 py-3 md:px-4 md:py-4">
      <div className="relative overflow-hidden rounded-[28px] bg-neutral-950 px-5 py-16 text-white md:rounded-[36px] md:px-12 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-20 h-[420px] w-[420px] rounded-full bg-red-600/10 blur-[140px]"
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
            <div>
              <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.3em] text-red-500">
                {eyebrow}
              </span>
              <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-base text-white/60">
                {subtitle}
              </p>
            </div>
            {badge && (
              <div className="hidden shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-white/60 md:flex">
                {badge}
              </div>
            )}
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
