"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BsCameraVideo,
  BsBuilding,
  BsMusicNote,
  BsTv,
  BsPhone,
  BsX,
  BsQuestion,
  BsArrowRight,
  BsTelephone,
  BsEnvelope,
  BsGeoAlt,
} from "react-icons/bs";
import Link from "next/link";
import { QuoteFormModal } from "@/components/CTASectionTwo";

// --- Component Helpers ---

// The Strapi cards carry no page of their own, so match them by title.
const SERVICE_LINKS: Record<string, string> = {
  "Event Coverage": "/services/film-video-production/event-films",
  "Corporate Videos": "/services/film-video-production/corporate-films",
  "Music Video Production": "/services/film-video-production/music-videos",
  "TV and Digital Commercials": "/services/film-video-production/tv-commercials",
  "Digital Content Creation":
    "/services/film-video-production/social-media-video",
};

const ICON_MAP: { [key: string]: React.ReactNode } = {
  "Event Coverage": <BsCameraVideo className="w-6 h-6" />,
  "Corporate Videos": <BsBuilding className="w-6 h-6" />,
  "Music Video Production": <BsMusicNote className="w-6 h-6" />,
  "TV and Digital Commercials": <BsTv className="w-6 h-6" />,
  "Digital Content Creation": <BsPhone className="w-6 h-6" />,
};

// --- Updated Contact Modal ---
const ContactModal = ({
  isOpen,
  onClose,
  data,
}: {
  isOpen: boolean;
  onClose: () => void;
  data: any;
}) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[9999] p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 30 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-white rounded-3xl p-8 max-w-md w-full relative shadow-2xl overflow-hidden text-center"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 text-gray-400 hover:text-gray-900 transition-colors p-2 hover:bg-gray-100 rounded-full z-50 cursor-pointer"
          >
            <BsX className="w-6 h-6" />
          </button>

          <div className="relative z-10 flex flex-col items-center gap-6">
            <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 shadow-sm border border-red-100">
              <BsTelephone className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-gray-900">Get in Touch</h3>
              <p className="text-gray-500 text-sm">
                We'd love to hear from you. Reach out to us directly or visit
                our contact page.
              </p>
            </div>

            <div className="w-full h-px bg-gray-100" />

            <div className="w-full space-y-4 text-left">
              <div className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="mt-1 text-red-500">
                  <BsGeoAlt className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                    Locations
                  </p>
                  <p className="text-gray-800 font-medium text-sm leading-relaxed">
                    UK: Seymour Road, London N8 0BH (Pan UK)
                    <br />
                    India: Rohini, New Delhi (Pan India)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="mt-1 text-red-500">
                  <BsEnvelope className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                    Contact Info
                  </p>
                  <p className="text-gray-800 font-medium text-sm">
                    <a href="tel:+447776842718" className="hover:text-red-600">
                      UK / +44 7776 842718
                    </a>
                  </p>
                  <p className="text-gray-800 font-medium text-sm mt-1">
                    <a href="tel:+919999159950" className="hover:text-red-600">
                      India / +91 99991 59950
                    </a>
                  </p>
                  <p className="text-gray-800 font-medium text-sm mt-1">
                    bgfp@birthgiverfilmproduction.com
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className="w-full bg-linear-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white font-bold py-4 rounded-xl transition-all transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-red-500/30 flex items-center justify-center gap-2 group"
            >
              <span>Go to Contact Page</span>
              <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

// Service Card
const ServiceCard = ({ service }: { service: any }) => (
  <Link
    href={SERVICE_LINKS[service.title] ?? "/services"}
    className="group relative bg-white p-8 h-full border-r border-gray-100 min-w-[300px] md:min-w-[400px] flex flex-col justify-between hover:bg-red-50/30 transition-colors duration-300 block cursor-pointer"
  >
    <div className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-red-600 transition-colors duration-300" />
    <div>
      <div className="flex items-center justify-center w-14 h-14 bg-linear-to-br from-red-500 to-red-600 rounded-lg mb-6 group-hover:scale-110 transition-transform duration-300 shadow-md">
        <div className="text-white">{service.icon}</div>
      </div>
      <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-red-600 transition-colors duration-300">
        {service.title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
        {service.description}
      </p>
    </div>
    <div className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold uppercase tracking-widest text-xs transition-all duration-300 bg-transparent border border-red-600 text-red-600 group-hover:bg-red-600 group-hover:text-white group-hover:shadow-lg group-hover:-translate-y-1 mt-auto w-fit">
      <span>{service.link?.name || "Learn More"}</span>
      <svg
        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
    </div>
  </Link>
);

// --- Main Component ---
export default function OtherServices({ data, readyData }: any) {
  const [activeModal, setActiveModal] = useState<"contact" | "quote" | null>(
    null,
  );

  const services =
    data?.cards?.map((card: any) => ({
      id: card.id,
      title: card.title,
      description: card.description,
      link: card.link,
      icon: ICON_MAP[card.title] || <BsQuestion className="w-6 h-6" />,
    })) || [];

  if (!services || services.length === 0) {
    return null;
  }

  const marqueeServices = [...services, ...services];

  return (
    <>
      <ContactModal
        isOpen={activeModal === "contact"}
        onClose={() => setActiveModal(null)}
        data={readyData}
      />

      <QuoteFormModal
        isOpen={activeModal === "quote"}
        onClose={() => setActiveModal(null)}
      />

      <div className="w-full py-10 bg-linear-to-br from-gray-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-20 text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6 bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent"
          >
            {data?.title || "Our Other Services"}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8"
          >
            {data?.description ||
              "Find the perfect production service for your needs."}
          </motion.p>
        </div>

        <div className="relative w-full bg-white border-y border-gray-100 shadow-inner">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-white to-transparent z-10 pointer-events-none" />

          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .marquee-track {
              animation: marquee 25s linear infinite;
            }
            .marquee-track:hover {
              animation-play-state: paused;
            }
          `}</style>

          <div className="flex overflow-hidden px-4 md:px-10">
            <div className="flex gap-0 marquee-track">
              {marqueeServices.map((service, index) => (
                <ServiceCard key={`${service.id}-${index}`} service={service} />
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-8xl mx-auto px-4 md:px-8 mt-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-[2.5rem] px-6 py-16 sm:px-16 sm:py-24"
          >
            <div className="absolute inset-0 z-0 bg-neutral-950">
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
                backgroundSize: "88px 88px",
                maskImage:
                  "radial-gradient(ellipse at 70% 50%, black 20%, transparent 75%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse at 70% 50%, black 20%, transparent 75%)",
              }}
            />
            <div className="absolute -left-24 -bottom-32 h-[420px] w-[420px] rounded-full bg-red-600/20 blur-[140px]" />
          </div>

            

            <div className="relative z-10 flex flex-col items-center justify-center text-center">
              <h3 className="mb-6 text-3xl font-bold tracking-tight text-white md:text-5xl leading-tight">
                {readyData?.title || "Ready to bring your vision to life?"}
              </h3>

              <p className="mb-10 max-w-2xl text-lg text-white">
                {readyData?.description ||
                  "Join hundreds of satisfied clients. Let's create something extraordinary together."}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <button
                  onClick={() => setActiveModal("quote")}
                  className="group relative inline-flex items-center justify-center bg-transparent text-white border border-red-600 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:bg-red-600 hover:text-white hover:border-red-600 hover:shadow-[0_0_20px_rgba(220,38,38,0.5)] cursor-pointer hover:-translate-y-1"
                >
                  <span className="mr-2">
                    {readyData?.quote?.name || "Get Your Quote"}
                  </span>
                  <BsArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <button
                  onClick={() => setActiveModal("contact")}
                  className="group inline-flex items-center justify-center bg-transparent border border-white/50 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:bg-white hover:text-black cursor-pointer hover:border-white/40"
                >
                  <BsTelephone className="w-5 h-5 mr-2 text-gray-400 group-hover:text-black transition-colors" />
                  <span>Contact Us</span>
                </button>
              </div>

              <div className="mt-8 flex items-center justify-center space-x-6 text-sm text-white">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                  Fast Response
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                  Free Consultation
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
