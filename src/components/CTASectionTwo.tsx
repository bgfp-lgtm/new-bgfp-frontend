"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  BsArrowRight,
  BsTelephone,
  BsX,
  BsGeoAlt,
  BsEnvelope,
} from "react-icons/bs";
import { FaTimes, FaArrowRight, FaPaperPlane } from "react-icons/fa";
import { submitEnquiry } from "@/lib/submitEnquiry";

// --- 1. Quote Form Modal (Get Your Quote) with Google Sheets Integration ---
// Shared with the homepage (OtherServices), so keep this the only copy.
export const QuoteFormModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "failed"
  >("idle");

  // Goes up each time the pop-up closes, so a slow reply to an earlier send
  // can't clear or close a form that has since been reopened.
  const visit = useRef(0);

  useEffect(() => {
    // Lock the page on <html> only: locking <body> too breaks sticky headers.
    const root = document.documentElement;
    if (isOpen) {
      root.style.overflow = "hidden";
    } else {
      setStatus("idle"); // Reset status when modal closes
    }
    return () => {
      root.style.overflow = "";
      visit.current += 1;
    };
  }, [isOpen]);

  // Close shortly after a successful send. The cleanup cancels the timer if
  // the visitor closes the pop-up first, so it can't shut a reopened form.
  useEffect(() => {
    if (!isOpen || status !== "success") return;
    const id = setTimeout(onClose, 2000);
    return () => clearTimeout(id);
  }, [isOpen, status, onClose]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!form.name || !form.email || !form.message || !form.inquiryType) {
      setStatus("error");
      return;
    }

    const sentFrom = visit.current;
    try {
      setStatus("submitting");

      await submitEnquiry(form);
      if (visit.current !== sentFrom) return;

      setStatus("success");
      setForm({
        name: "",
        email: "",
        phone: "",
        inquiryType: "",
        message: "",
      });
    } catch (error) {
      console.error("Submission error:", error);
      if (visit.current !== sentFrom) return;
      setStatus("failed");
    }
  };

  if (!isOpen) return null;

  return (
    // data-lenis-prevent: the wheel scrolls this form, not the page behind it.
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[9999] flex items-center justify-center px-4"
    >
      <div
        className="absolute inset-0 bg-zinc-900/90 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative bg-white w-full max-w-lg rounded-3xl p-8 md:p-10 shadow-2xl animate-in fade-in zoom-in duration-300 max-h-[90vh] overflow-y-auto no-scrollbar">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-zinc-400 hover:text-red-600 transition-colors"
        >
          <FaTimes size={24} />
        </button>

        <div className="mb-8">
          <span className="text-red-600 font-mono text-xs font-bold uppercase tracking-widest mb-2 block">
            Get in Touch
          </span>
          <h3 className="text-3xl font-bold text-zinc-900">
            Start Your Project
          </h3>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-xs font-bold uppercase text-zinc-500 mb-2">
              Name
            </label>
            <input
              type="text"
              aria-label="Your name"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-zinc-500 mb-2">
              Email
            </label>
            <input
              type="email"
              aria-label="Email address"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="hello@company.com"
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-zinc-500 mb-2">
              Phone (Optional)
            </label>
            <input
              type="tel"
              aria-label="Phone number"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Your Phone Number"
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-zinc-500 mb-2">
              Inquiry Type
            </label>
            <div className="relative">
              <select
                aria-label="Type of enquiry"
                name="inquiryType"
                required
                value={form.inquiryType}
                onChange={handleChange}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all appearance-none cursor-pointer"
              >
                <option value="" disabled>
                  Select an Option
                </option>
                <option value="Software Development">
                  Software Development
                </option>
                <option value="Film Production">Film Production</option>
                <option value="Marketing">Marketing</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-zinc-500 mb-2">
              Project Details
            </label>
            <textarea
              aria-label="Your message"
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your project..."
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="group/submit flex items-center justify-center gap-3 w-full py-4 rounded-2xl font-bold uppercase tracking-widest text-xs transition-all duration-300 mt-4 bg-transparent border border-red-600 text-red-600 hover:bg-red-600 hover:text-white hover:shadow-lg hover:-translate-y-1"
          >
            <span>
              {status === "submitting"
                ? "Processing..."
                : status === "success"
                  ? "Sent!"
                  : "Send Request"}
            </span>
            {status === "success" ? (
              <FaPaperPlane />
            ) : (
              <FaArrowRight className="transition-transform duration-300 group-hover/submit:translate-x-1" />
            )}
          </button>

          {status === "error" && (
            <p className="mt-2 text-red-600 text-center text-xs font-bold uppercase tracking-widest">
              * Please fill out all required fields.
            </p>
          )}
          {status === "failed" && (
            <p
              role="alert"
              className="mt-2 text-red-600 text-center text-xs font-bold uppercase tracking-widest"
            >
              Sorry, your message didn't send. Please try again, or message us
              on WhatsApp.
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

// --- 2. Contact Modal (Contact Us) ---
const ContactModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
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

export default function CTASectionTwo() {
  const [activeModal, setActiveModal] = useState<"quote" | "contact" | null>(
    null,
  );

  return (
    <>
      <QuoteFormModal
        isOpen={activeModal === "quote"}
        onClose={() => setActiveModal(null)}
      />
      <ContactModal
        isOpen={activeModal === "contact"}
        onClose={() => setActiveModal(null)}
      />

      <div className="max-w-8xl mx-auto px-4 md:px-8 my-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2.5rem] px-6 py-16 sm:px-16 sm:py-24 shadow-2xl"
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
              Ready to bring your vision to life?
            </h3>

            <p className="mb-10 max-w-2xl text-lg text-white">
              Join hundreds of satisfied clients. Let's create something
              extraordinary together.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={() => setActiveModal("quote")}
                suppressHydrationWarning
                className="group relative inline-flex items-center justify-center bg-transparent text-white border border-red-600 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:bg-red-600 hover:text-white hover:border-red-600 hover:shadow-[0_0_20px_rgba(220,38,38,0.5)] cursor-pointer hover:-translate-y-1"
              >
                <span className="mr-2">{"Get Your Quote"}</span>
                <BsArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => setActiveModal("contact")}
                suppressHydrationWarning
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
    </>
  );
}
