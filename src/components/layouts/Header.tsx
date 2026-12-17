"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import { getStrapiMedia } from "@/lib/utils";

interface HeaderProps {
  data: {
    logo: { url: string; name: string };
    link: { id: number; name: string; path: string }[];
    cta: { id: number; name: string; path: string };
  };
}

type NavLink = {
  id: number;
  name: string;
  path: string;
  children?: { name: string; path: string; image: string }[];
};

const navLinks: NavLink[] = [
  { id: 1, name: "Home", path: "/" },
  {
    id: 2,
    name: "Services",
    path: "/services",
    children: [
      {
        name: "Film Production",
        path: "/film-production",
        image: "/services/film-production.jpg",
      },
      {
        name: "Software Development",
        path: "/software-development",
        image: "/services/software-development.jpg",
      },
      {
        name: "Marketing Strategy",
        path: "/marketing-strategy",
        image: "/services/marketing-strategy.jpg",
      },
    ],
  },
  { id: 3, name: "About us", path: "/about-us" },
  { id: 4, name: "Projects", path: "/projects" },
  { id: 5, name: "Careers", path: "/careers" },
  { id: 6, name: "Blog Posts", path: "/blog" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Header({ data }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState(false);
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
    const root = document.documentElement;
    root.style.overflow = isMenuOpen ? "hidden" : "";
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      root.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Close menus whenever the route changes.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs per route
  useEffect(() => {
    setIsMenuOpen(false);
    setServicesOpen(false);
    setExpandedMobile(false);
  }, [pathname]);

  const isActive = (path: string) =>
    path === "/"
      ? pathname === "/"
      : pathname === path || pathname.startsWith(`${path}/`);
  const isParentActive = (link: NavLink) =>
    link.children?.some((child) => isActive(child.path)) ?? false;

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
            const active = link.children
              ? isParentActive(link)
              : isActive(link.path);
            const pill = `relative flex items-center gap-1 rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
              active ? "text-white" : "text-white/70 hover:text-white"
            }`;
            const dot = active && (
              <motion.span
                layoutId="nav-dot"
                className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-red-500"
              />
            );

            if (!link.children) {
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
                className="relative"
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
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.25, ease }}
                      className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-4"
                    >
                      <div className="grid grid-cols-3 gap-2 rounded-3xl border border-white/10 bg-neutral-950/95 p-2 shadow-2xl backdrop-blur-xl">
                        {link.children.map((child) => (
                          <Link
                            key={child.path}
                            href={child.path}
                            className="group relative block aspect-[4/5] overflow-hidden rounded-2xl"
                          >
                            <Image
                              src={child.image}
                              alt=""
                              fill
                              sizes="180px"
                              className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3">
                              <span
                                className={`text-sm font-semibold leading-tight ${
                                  isActive(child.path)
                                    ? "text-red-400"
                                    : "text-white"
                                }`}
                              >
                                {child.name}
                              </span>
                              <FiArrowUpRight className="h-4 w-4 shrink-0 text-white/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                            </div>
                          </Link>
                        ))}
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
                  {link.children ? (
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
                            <div className="grid grid-cols-3 gap-2 pb-4">
                              {link.children.map((child) => (
                                <Link
                                  key={child.path}
                                  href={child.path}
                                  onClick={closeMenu}
                                  className="relative block aspect-[3/4] overflow-hidden rounded-xl"
                                >
                                  <Image
                                    src={child.image}
                                    alt=""
                                    fill
                                    sizes="33vw"
                                    className="object-cover"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                                  <span className="absolute inset-x-2 bottom-2 text-xs font-semibold leading-tight text-white">
                                    {child.name}
                                  </span>
                                </Link>
                              ))}
                            </div>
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
