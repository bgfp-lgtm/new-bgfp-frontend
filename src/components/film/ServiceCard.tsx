"use client";

import { useState } from "react";
import Image from "next/image";
import { FaArrowRight, FaTimes, FaPaperPlane } from "react-icons/fa";
import { submitEnquiry } from "@/lib/submitEnquiry";

export default function ServiceCard({
  service,
  imageUrl,
  index,
}: {
  service: any;
  imageUrl: string | null | undefined;
  index?: number;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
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

  // Prevent scrolling when modal is open
  const toggleModal = (state: boolean) => {
    setIsModalOpen(state);
    if (state) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setStatus("idle"); // Reset status on close
    }
  };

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

    // Basic Validation
    if (!form.name || !form.email || !form.message || !form.inquiryType) {
      setStatus("error");
      return;
    }

    try {
      setStatus("submitting");

      await submitEnquiry(form);

      setStatus("success");
      setForm({
        name: "",
        email: "",
        phone: "",
        inquiryType: "",
        message: "",
      });

      // Optional: Close modal automatically after success
      setTimeout(() => toggleModal(false), 2000);
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("failed");
    }
  };

  return (
    <>
      {/* --- SERVICE CARD UI --- */}
      <article className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.03] transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.05]">
        <div className="relative h-[240px] w-full overflow-hidden md:h-[300px]">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={service.title}
              fill
              sizes="(min-width: 1200px) 560px, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-neutral-900" />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-30 transition-opacity duration-700 group-hover:opacity-60" />
          {typeof index === "number" && (
            <span className="absolute left-6 top-6 rounded-md border border-white/20 bg-black/30 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-white/80 backdrop-blur-md">
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
          <h3 className="absolute inset-x-6 bottom-5 text-2xl font-bold tracking-tight text-white transition-transform duration-700 ease-out group-hover:-translate-y-1 md:inset-x-8 md:text-3xl">
            {service.title}
          </h3>
        </div>

        <div className="flex flex-1 flex-col p-6 md:p-8">
          <p className="mb-8 flex-grow text-base leading-relaxed text-white/60">
            {service.description}
          </p>
          <button
            type="button"
            onClick={() => toggleModal(true)}
            className="group/btn inline-flex w-full items-center justify-between rounded-full bg-white py-1.5 pl-6 pr-1.5 text-sm font-semibold text-black transition-colors duration-300 hover:bg-red-600 hover:text-white"
          >
            <span>Start Project</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:bg-white group-hover/btn:text-black">
              <FaArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-red-600 transition-transform duration-700 group-hover:scale-x-100" />
      </article>

      {/* --- MODAL / POPUP --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-zinc-900/90 backdrop-blur-sm transition-opacity"
            onClick={() => toggleModal(false)}
          />

          <div className="relative bg-white w-full max-w-lg rounded-3xl p-8 md:p-10 shadow-2xl animate-in fade-in zoom-in duration-300 max-h-[90vh] overflow-y-auto no-scrollbar">
            <button
              onClick={() => toggleModal(false)}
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
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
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
                  value={form.email}
                  onChange={handleChange}
                  placeholder="hello@company.com"
                  required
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
                    value={form.inquiryType}
                    onChange={handleChange}
                    required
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
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all resize-none"
                ></textarea>
              </div>

              {/* --- UPDATED SUBMIT BUTTON --- */}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="group/submit flex items-center justify-center gap-3 w-full py-4 rounded-2xl font-bold uppercase tracking-widest text-xs transition-all duration-300 mt-4 
                
                /* Inactive State (Ghost) */
                bg-transparent border border-red-600 text-red-600 
                
                /* Hover State (Filled & Animated) */
                hover:bg-red-600 hover:text-white hover:shadow-lg hover:-translate-y-1"
              >
                <span>
                  {status === "submitting"
                    ? "Sending..."
                    : status === "success"
                      ? "Message Sent!"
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
                  Sorry, your message didn't send. Please try again, or message
                  us on WhatsApp.
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  );
}
