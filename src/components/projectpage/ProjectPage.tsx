"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projectDisplayTitle, projectSlug } from "@/lib/projects";
import Link from "next/link";
import Image from "next/image";
import VideoModal from "./VideoModal";
import { FaArrowRight, FaPlay } from "react-icons/fa";
import CTASectionTwo from "../CTASectionTwo";

export default function ProjectPage({
  cta,
  projects,
  showHero = true,
  showCta = true,
  heading = "Featured Projects",
  limit,
}: any) {
  const [openVideoUrl, setOpenVideoUrl] = useState<string | null>(null);
  const [openTitle, setOpenTitle] = useState<string | undefined>(undefined);

  // Filter projects if limit is set
  const displayedProjects =
    limit && projects ? projects.slice(0, limit) : projects;

  return (
    <div>
      {/* =========================================
          1. CINEMATIC HERO SECTION
      ========================================= */}
      {showHero && (
        <section className="relative h-[90vh] w-full flex flex-col justify-end pb-12 md:pb-24 px-6 md:px-12 overflow-hidden bg-black">
          {/* Background Video */}
          <div className="absolute inset-0 w-full h-full z-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover opacity-90"
            >
              <source src="/about.mp4" type="video/mp4" />
            </video>
            {/* Gradient for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 w-full max-w-screen-2xl mx-auto border-t border-white/20 pt-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.8)]"></div>
              <span className="text-xs font-mono uppercase tracking-widest text-white/80">
                Our Portfolio
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tighter mb-8 text-white max-w-6xl"
            >
              Our Projects
            </motion.h1>

            <div className="flex flex-col md:flex-row justify-between items-end gap-8">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-gray-200 text-lg md:text-xl max-w-2xl leading-relaxed"
              >
                Discover our portfolio of creative projects and see the impact
                of our work.
              </motion.p>
            </div>
          </div>
        </section>
      )}

      {/* --- Projects Grid --- */}
      <div className="w-full bg-white px-3 py-3 md:px-4 md:py-4">
        <div className="relative mx-auto w-full overflow-hidden rounded-[28px] bg-neutral-950 px-5 py-16 md:rounded-[36px] md:px-12 md:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-40 h-[420px] w-[420px] rounded-full bg-red-600/10 blur-[140px]"
          />
          <div className="relative mb-12 text-center">
            <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.3em] text-red-500">
              Portfolio
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
              {heading}
            </h2>
            <p className="text-white/60">
              TV commercials, ad films and brand films for clients in the UK
              and India. Select a project to watch it.
            </p>
          </div>

          {!displayedProjects ? (
            <div className="flex justify-center items-center py-20">
              <div className="text-lg text-white/60">Loading projects...</div>
            </div>
          ) : displayedProjects.length === 0 ? (
            <div className="flex justify-center items-center py-20">
              <div className="text-lg text-white/60">
                No projects available at the moment.
              </div>
            </div>
          ) : (
            <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
              {displayedProjects.map((project: any, index: number) => {
                const hasLink = project.link && project.link.trim().length > 0;
                const href = `/projects/${projectSlug(project)}`;

                return (
                  <Link
                    key={project.id}
                    href={href}
                    className="group relative block w-full aspect-video overflow-hidden rounded-[20px] bg-neutral-900 text-left outline-none ring-red-600 transition-all duration-500 focus-visible:ring-2"
                  >
                    {/* 1. Background Image (Scales on Hover) */}
                    {project.image?.url ? (
                      <Image
                        fill
                        sizes="(min-width: 1280px) 640px, (min-width: 768px) 50vw, 100vw"
                        priority={index < 2}
                        src={project.image.url}
                        alt={projectDisplayTitle(project)}
                        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-500 bg-gray-200">
                        No Preview
                      </div>
                    )}

                    {/* 2. Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90" />

                    {/* 3. Content Overlay */}
                    {/* UPDATED: flex-row, justify-start to group them left-aligned */}
                    <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 flex flex-row items-center justify-start gap-4">
                      {/* A. Watch Button (FIRST) */}
                      <div className="shrink-0">
                        {hasLink ? (
                          <div
                            className="inline-flex items-center gap-3 px-5 py-3 md:px-6 md:py-3 rounded-lg font-bold uppercase tracking-widest text-[10px] md:text-xs transition-all duration-300 
                            bg-transparent border border-red-600 text-white
                            group-hover:bg-red-600 group-hover:text-white group-hover:shadow-lg group-hover:-translate-y-1"
                          >
                            <FaPlay className="w-2 h-2 md:w-3 md:h-3" />
                            <span className="hidden sm:inline">Watch Now</span>
                            <span className="sm:hidden">Play</span>
                          </div>
                        ) : (
                          <span className="text-white/60 text-xs font-mono uppercase tracking-widest">
                            Soon
                          </span>
                        )}
                      </div>

                      {/* B. Title (SECOND) */}
                      <h3 className="text-xl md:text-xl font-bold text-white tracking-wide drop-shadow-md leading-tight text-left">
                        {projectDisplayTitle(project)}
                      </h3>
                    </div>
                    {hasLink && (
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-white/90 text-black opacity-0 shadow-xl backdrop-blur transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
                      >
                        <FaPlay className="ml-1 h-4 w-4" />
                      </span>
                    )}
                    <span className="absolute left-5 top-5 rounded-md border border-white/20 bg-black/30 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-white/80 backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-red-600 transition-transform duration-700 group-hover:scale-x-100" />
                  </Link>
                );
              })}
            </div>
          )}

          {/* View More Button */}
          {limit && (
            <div className="mt-16 flex justify-center">
              <Link
                href="/projects"
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-white text-black hover:text-white rounded-full font-bold uppercase tracking-wider hover:bg-red-600 transition-colors duration-300"
              >
                View More Projects
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          )}
        </div>
      </div>

      <CTASectionTwo />

      <VideoModal
        open={Boolean(openVideoUrl)}
        videoUrl={openVideoUrl}
        title={openTitle}
        onClose={() => {
          setOpenVideoUrl(null);
          setOpenTitle(undefined);
        }}
      />
    </div>
  );
}
