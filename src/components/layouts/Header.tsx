"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import type { ServiceNavItem } from "@/data/services";
import { getStrapiMedia } from "@/lib/utils";

interface HeaderProps {
  data: {
    logo: { url: string; name: string };
    link: { id: number; name: string; path: string }[];
    cta: { id: number; name: string; path: string };
  };
  services: ServiceNavItem[];
}

type NavLink = {
  id: number;
  name: string;
  path: string;
  mega?: boolean;
};

const navLinks: NavLink[] = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "Services", path: "/services", mega: true },
  { id: 3, name: "Our Work", path: "/projects" },
  { id: 4, name: "About Us", path: "/about-us" },
  { id: 5, name: "Journal", path: "/blog" },
  { id: 6, name: "Careers", path: "/careers" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Header({ data, services }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState(false);
  const [mobileCategory, setMobileCategory] = useState<string | null>(null);
  const [activeCat, setActiveCat] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const pathname = usePathname();
  const logoUrl = getStrapiMedia(data?.logo?.url) || "/logo.webp";

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Lock <html> only. Locking <body> as well makes it its own scroll box, so
    // the sticky header (and its close button) jumps back to the page top.
    const root = document.documentElement;
    root.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      root.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Close menus whenever the route changes.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs per route
  useEffect(() => {
    setIsMenuOpen(false);
    setServicesOpen(false);
    setExpandedMobile(false);
    setMobileCategory(null);
  }, [pathname]);

  const isActive = (path: string) =>
    path === "/"
      ? pathname === "/"
      : pathname === path || pathname.startsWith(`${path}/`);
  const isParentActive = (link: NavLink) =>
    link.mega
      ? pathname.startsWith("/services") ||
        services.some((c) => isActive(c.href))
      : isActive(link.path);
  const current = services[activeCat] ?? services[0];

  const closeMenu = () => {
    setIsMenuOpen(false);
    setExpandedMobile(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full max-w-[100vw] transition-colors duration-500 ${
        isScrolled && !isMenuOpen ? "bg-transparent" : "bg-black"
      }`}
    >
      <div
        className={`relative z-50 mx-auto flex items-center justify-between transition-all duration-500 ease-out ${
          isScrolled && !isMenuOpen
            ? "mt-3 w-[calc(100%-1.5rem)] max-w-6xl rounded-full border border-white/10 bg-neutral-950/75 px-4 py-2.5 shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6"
            : "w-full max-w-[1600px] px-4 py-5 sm:px-8 lg:px-12"
        }`}
      >
        <Link href="/" onClick={closeMenu} className="shrink-0">
          <Image
            src={logoUrl}
            alt="Birthgiver Film Productions logo"
            width={130}
            height={130}
            priority
            className={`h-auto transition-all duration-500 ${
              isScrolled ? "w-20 md:w-[104px]" : "w-24 md:w-[130px]"
            }`}
          />
        </Link>

        {/* --- Desktop nav --- */}
        <nav
          aria-label="Main"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
        >
          {navLinks.map((link) => {
            const active = isParentActive(link);
            const pill = `relative flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm xl:px-4 transition-colors duration-300 ${
              active ? "text-white" : "text-white/70 hover:text-white"
            }`;
            const dot = active && (
              <motion.span
                layoutId="nav-dot"
                className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-red-500"
              />
            );

            if (!link.mega) {
              return (
                <Link key={link.id} href={link.path} className={pill}>
                  {link.name}
                  {dot}
                </Link>
              );
            }

            return (
              // biome-ignore lint/a11y/noStaticElementInteractions: hover opens the menu; the button inside handles keyboard
              <div
                key={link.id}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                onKeyDown={(e) => e.key === "Escape" && setServicesOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onClick={() => setServicesOpen(true)}
                  className={pill}
                >
                  {link.name}
                  <FiChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />
                  {dot}
                </button>

                <AnimatePresence>
                  {servicesOpen && current && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.25, ease }}
                      className="absolute left-1/2 top-full w-[min(1040px,calc(100vw-2rem))] -translate-x-1/2 pt-4"
                    >
                      <div className="grid grid-cols-[280px_1fr_220px] overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/95 shadow-2xl backdrop-blur-xl">
                        {/* Parent categories */}
                        <ul className="border-r border-white/10 p-3">
                          {services.map((cat, i) => (
                            <li key={cat.slug}>
                              <Link
                                href={cat.href}
                                onMouseEnter={() => setActiveCat(i)}
                                onFocus={() => setActiveCat(i)}
                                className={`group flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                                  i === activeCat
                                    ? "bg-white/10 text-white"
                                    : "text-white/60 hover:text-white"
                                }`}
                              >
                                <span className="flex items-center gap-3">
                                  <span className="font-mono text-[0.65rem] text-red-500">
                                    {String(i + 1).padStart(2, "0")}
                                  </span>
                                  {cat.title}
                                </span>
                                <FiArrowUpRight
                                  className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                                    i === activeCat
                                      ? "translate-x-0 opacity-100"
                                      : "-translate-x-1 opacity-0"
                                  }`}
                                />
                              </Link>
                            </li>
                          ))}
                          <li className="mt-2 border-t border-white/10 px-4 pt-3">
                            <Link
                              href="/services"
                              className="text-xs font-semibold uppercase tracking-widest text-white/50 transition-colors hover:text-white"
                            >
                              All services
                            </Link>
                          </li>
                        </ul>

                        {/* Sub-services of the hovered category */}
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={current.slug}
                            initial={{ opacity: 0, x: 8 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -8 }}
                            transition={{ duration: 0.2, ease }}
                            className="p-7"
                          >
                            <Link
                              href={current.href}
                              className="group inline-flex items-center gap-2 text-xl font-semibold text-white"
                            >
                              {current.title}
                              <FiArrowUpRight className="h-5 w-5 text-red-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </Link>
                            <p className="mt-2 max-w-md text-sm text-white/50">
                              {current.summary}
                            </p>
                            <div className="mt-6 space-y-5">
                              {current.groups.map((g) => (
                                <div key={g.title}>
                                  <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-red-500/90">
                                    {g.title}
                                  </p>
                                  <ul
                                    className={`grid gap-x-6 gap-y-0.5 ${
                                      g.links.length === 3
                                        ? "grid-cols-3"
                                        : "grid-cols-2"
                                    }`}
                                  >
                                    {g.links.map((l) => (
                                      <li key={l.href}>
                                        <Link
                                          href={l.href}
                                          className={`group flex items-center gap-2 rounded-lg py-1.5 text-sm transition-colors ${
                                            isActive(l.href) &&
                                            l.href !== current.href
                                              ? "text-red-400"
                                              : "text-white/75 hover:text-white"
                                          }`}
                                        >
                                          <span className="h-px w-3 shrink-0 bg-white/20 transition-all duration-300 group-hover:w-5 group-hover:bg-red-500" />
                                          {l.name}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        </AnimatePresence>

                        {/* Picture */}
                        <Link
                          href={current.href}
                          className="group relative m-3 block overflow-hidden rounded-2xl"
                        >
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={current.image}
                              initial={{ opacity: 0, scale: 1.04 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.35, ease }}
                              className="absolute inset-0"
                            >
                              <Image
                                src={current.image}
                                alt=""
                                fill
                                sizes="220px"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                            </motion.div>
                          </AnimatePresence>
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                          <span className="absolute inset-x-4 bottom-4 text-xs font-semibold uppercase tracking-widest text-white/80">
                            Explore
                          </span>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {data?.cta && (
            <Link
              href={data.cta.path}
              className="group hidden items-center gap-2 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-sm font-semibold text-black transition-colors duration-300 hover:bg-red-600 hover:text-white lg:inline-flex"
            >
              <span>{data.cta.name}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-black">
                <FiArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          )}

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden"
          >
            <span
              className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                isMenuOpen ? "rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                isMenuOpen ? "-rotate-45" : "translate-y-1"
              }`}
            />
          </button>
        </div>
      </div>

      {/* --- Mobile menu --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            data-lenis-prevent
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
            className="fixed inset-0 z-40 overflow-y-auto bg-neutral-950 px-6 pb-10 pt-28 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease }}
                  className="border-b border-white/10"
                >
                  {link.mega ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={expandedMobile}
                        onClick={() => setExpandedMobile((open) => !open)}
                        className={`flex w-full items-center justify-between py-4 text-left text-3xl font-semibold ${
                          isParentActive(link) ? "text-red-500" : "text-white"
                        }`}
                      >
                        {link.name}
                        <FiChevronDown
                          className={`h-6 w-6 text-white/50 transition-transform duration-300 ${
                            expandedMobile ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {expandedMobile && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease }}
                            className="overflow-hidden"
                          >
                            <ul className="pb-4">
                              {services.map((cat) => {
                                const open = mobileCategory === cat.slug;
                                return (
                                  <li
                                    key={cat.slug}
                                    className="border-t border-white/5"
                                  >
                                    <div className="flex items-center justify-between">
                                      <Link
                                        href={cat.href}
                                        onClick={closeMenu}
                                        className={`flex-1 py-3 text-base font-medium ${
                                          isActive(cat.href)
                                            ? "text-red-400"
                                            : "text-white/85"
                                        }`}
                                      >
                                        {cat.title}
                                      </Link>
                                      <button
                                        type="button"
                                        aria-expanded={open}
                                        aria-label={`Show ${cat.title} services`}
                                        onClick={() =>
                                          setMobileCategory(
                                            open ? null : cat.slug,
                                          )
                                        }
                                        className="flex h-11 w-11 items-center justify-center text-white/50"
                                      >
                                        <FiChevronDown
                                          className={`h-5 w-5 transition-transform duration-300 ${
                                            open ? "rotate-180" : ""
                                          }`}
                                        />
                                      </button>
                                    </div>
                                    <AnimatePresence initial={false}>
                                      {open && (
                                        <motion.ul
                                          initial={{ height: 0, opacity: 0 }}
                                          animate={{
                                            height: "auto",
                                            opacity: 1,
                                          }}
                                          exit={{ height: 0, opacity: 0 }}
                                          transition={{ duration: 0.3, ease }}
                                          className="overflow-hidden pb-3 pl-4"
                                        >
                                          {cat.groups.map((g) => (
                                            <li key={g.title} className="pt-2">
                                              <p className="pb-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-red-500/90">
                                                {g.title}
                                              </p>
                                              <ul>
                                                {g.links.map((l) => (
                                                  <li key={l.href}>
                                                    <Link
                                                      href={l.href}
                                                      onClick={closeMenu}
                                                      className={`block py-2 text-sm ${
                                                        isActive(l.href)
                                                          ? "text-red-400"
                                                          : "text-white/60 hover:text-white"
                                                      }`}
                                                    >
                                                      {l.name}
                                                    </Link>
                                                  </li>
                                                ))}
                                              </ul>
                                            </li>
                                          ))}
                                        </motion.ul>
                                      )}
                                    </AnimatePresence>
                                  </li>
                                );
                              })}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={link.path}
                      onClick={closeMenu}
                      className={`flex items-center justify-between py-4 text-3xl font-semibold ${
                        isActive(link.path) ? "text-red-500" : "text-white"
                      }`}
                    >
                      {link.name}
                      <FiArrowUpRight className="h-6 w-6 text-white/30" />
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>

            {data?.cta && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5, ease }}
              >
                <Link
                  href={data.cta.path}
                  onClick={closeMenu}
                  className="mt-10 inline-flex w-full items-center justify-between rounded-full bg-white py-2 pl-6 pr-2 text-base font-semibold text-black"
                >
                  <span>{data.cta.name}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
                    <FiArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
