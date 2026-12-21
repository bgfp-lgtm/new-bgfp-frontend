"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheck,
  FaChevronDown,
  FaEnvelope,
  FaGlobeEurope,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import { submitEnquiry } from "@/lib/submitEnquiry";

/* ---------- booking helpers ---------- */

const TIMES = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];

const ZONES = [
  { id: "Europe/London", label: "London (UK time)" },
  { id: "Asia/Kolkata", label: "New Delhi (India time)" },
];

/*
 * Public holidays when nobody takes calls, by the visitor's chosen time zone.
 * UK: England and Wales bank holidays (gov.uk). India: the three national
 * holidays plus Christmas Day. The UK list is dated, so add each new year's
 * dates from https://www.gov.uk/bank-holidays before the last one passes.
 */
const HOLIDAYS: Record<string, string[]> = {
  "Europe/London": [
    "2026-12-25",
    "2026-12-28",
    "2027-01-01",
    "2027-03-26",
    "2027-03-29",
    "2027-05-03",
    "2027-05-31",
    "2027-08-30",
    "2027-12-27",
    "2027-12-28",
  ],
  "Asia/Kolkata": [],
};
const INDIA_FIXED = ["01-26", "08-15", "10-02", "12-25"];

function isHoliday(d: Date, zone: string) {
  const mmdd = `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  if (zone === "Asia/Kolkata") return INDIA_FIXED.includes(mmdd);
  return (HOLIDAYS[zone] ?? []).includes(`${d.getFullYear()}-${mmdd}`);
}

/** The next seven working days, starting tomorrow, skipping public holidays. */
function nextWorkingDays(zone: string, count = 7): Date[] {
  const days: Date[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6 && !isHoliday(d, zone)) days.push(new Date(d));
  }
  return days;
}

const fmt = (d: Date, o: Intl.DateTimeFormatOptions) =>
  d.toLocaleDateString("en-GB", o);

function to12h(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${suffix}`;
}

/* ---------- contact cards ---------- */

function InfoCard({
  icon,
  label,
  children,
  className = "",
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] p-6 transition-colors duration-500 hover:border-white/20 md:p-8 ${className}`}
    >
      {/* tile grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-700 group-hover:opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(to left, black, transparent 85%)",
          WebkitMaskImage: "linear-gradient(to left, black, transparent 85%)",
        }}
      />
      <div className="relative">
        <span className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white/80">
          {icon}
        </span>
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
          {label}
        </span>
        <div className="text-base text-white md:text-lg">{children}</div>
      </div>
    </div>
  );
}

/* ---------- page ---------- */

type Status = "idle" | "submitting" | "success" | "error" | "failed";

export default function ContactPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [days, setDays] = useState<Date[]>([]);
  const [day, setDay] = useState<number | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [zone, setZone] = useState(ZONES[0].id);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  // Dates depend on "today", so build them in the browser only.
  useEffect(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta")
      setZone("Asia/Kolkata");
  }, []);
  // Holidays differ by country, so the day list follows the chosen zone.
  useEffect(() => {
    setDays(nextWorkingDays(zone));
    setDay(null);
    setTime(null);
  }, [zone]);

  // Each step has a different height, so on phones the new step could open with
  // its first fields above the screen. Bring the card's top back into view.
  const cardRef = useRef<HTMLDivElement>(null);
  const view = status === "success" ? "done" : step;
  const shownView = useRef(view);
  useEffect(() => {
    if (shownView.current === view) return;
    shownView.current = view;
    const card = cardRef.current;
    if (card && card.getBoundingClientRect().top < 0)
      card.scrollIntoView({ block: "start", behavior: "instant" });
  }, [view]);

  const slotLabel = useMemo(() => {
    if (day === null || !time || !days[day]) return "";
    const zoneLabel = ZONES.find((z) => z.id === zone)?.label ?? zone;
    return `${fmt(days[day], { weekday: "long", day: "numeric", month: "long" })} at ${to12h(time)} · ${zoneLabel}`;
  }, [day, time, days, zone]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message || !form.inquiryType) {
      setStatus("error");
      return;
    }
    try {
      setStatus("submitting");
      await submitEnquiry({
        ...form,
        preferredCall: slotLabel,
        // Also in the message, so it reaches the sheet whatever columns it has.
        message: `Preferred call: ${slotLabel}\n\n${form.message}`,
      });
      setStatus("success");
    } catch (err) {
      console.error("Submission error:", err);
      setStatus("failed");
    }
  };

  const input =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white placeholder-white/30 outline-none transition-colors focus:border-red-500/70 focus:bg-white/[0.06]";
  const fieldLabel =
    "mb-2 block text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/50";

  return (
    <main className="min-h-screen bg-neutral-950 text-white selection:bg-red-600 selection:text-white">
      <section className="relative overflow-hidden px-5 pb-20 pt-32 md:px-10 md:pb-28 md:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-20 h-[480px] w-[480px] rounded-full bg-red-600/10 blur-[160px]"
        />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {/* LEFT: intro + details */}
          <div>
            <span className="mb-6 block text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
              Contact
            </span>
            <h1 className="text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
              Let&apos;s build
              <br />
              <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
                something bold.
              </span>
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-white/60">
              <strong className="font-semibold text-white">
                Ready to transform your digital presence?
              </strong>{" "}
              We are currently accepting new partnerships across the UK and
              India.
            </p>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              <InfoCard
                icon={<FaEnvelope />}
                label="Email"
                className="sm:col-span-2"
              >
                <Link
                  href="mailto:bgfp@birthgiverfilmproduction.com"
                  className="break-all transition-colors hover:text-red-400"
                >
                  bgfp@birthgiverfilmproduction.com
                </Link>
              </InfoCard>
              <InfoCard icon={<FaPhoneAlt />} label="Call us">
                <Link
                  href="tel:+447776842718"
                  className="block transition-colors hover:text-red-400"
                >
                  UK / +44 7776 842718
                </Link>
                <Link
                  href="tel:+919999159950"
                  className="block transition-colors hover:text-red-400"
                >
                  India / +91 99991 59950
                </Link>
              </InfoCard>
              <InfoCard icon={<FaMapMarkerAlt />} label="Studios">
                <address className="not-italic">
                  Seymour Road, London N8 0BH
                  <br />
                  Rohini, New Delhi
                </address>
              </InfoCard>
            </div>
          </div>

          {/* RIGHT: two-step booking card */}
          <div
            ref={cardRef}
            className="relative scroll-mt-24 rounded-[28px] border border-white/10 bg-neutral-900/70 p-6 shadow-2xl shadow-black/40 backdrop-blur md:p-10"
          >
            <AnimatePresence mode="wait" initial={false}>
              {status === "success" ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex min-h-[460px] flex-col items-start justify-center"
                >
                  <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white">
                    <FaCheck />
                  </span>
                  <h2 className="text-3xl font-bold md:text-4xl">
                    Thanks, {form.name.split(" ")[0]}.
                  </h2>
                  <p className="mt-4 max-w-md text-white/60">
                    We&apos;ve got your message. We&apos;ll email you to confirm
                    your call for {slotLabel}.
                  </p>
                </motion.div>
              ) : step === 1 ? (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                    Step 1 of 2
                  </span>
                  <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                    When should we chat<span className="text-red-500">?</span>
                  </h2>
                  <p className="mt-3 text-white/60">
                    Pick a time that suits you and we&apos;ll call to talk
                    through your idea and plan.
                  </p>

                  <span className={`${fieldLabel} mt-8`}>Select a day</span>
                  <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                    {days.map((d, i) => (
                      <button
                        key={d.toISOString()}
                        type="button"
                        onClick={() => setDay(i)}
                        aria-pressed={day === i}
                        className={`flex flex-col items-center rounded-xl border py-3 transition-all duration-300 ${
                          day === i
                            ? "border-white bg-white text-black"
                            : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/30 hover:text-white"
                        }`}
                      >
                        <span className="text-[0.7rem]">
                          {fmt(d, { weekday: "short" })}
                        </span>
                        <span className="text-xl font-semibold leading-tight">
                          {d.getDate()}
                        </span>
                        <span className="text-[0.6rem] uppercase tracking-wider opacity-60">
                          {fmt(d, { month: "short" })}
                        </span>
                      </button>
                    ))}
                  </div>

                  <span className={`${fieldLabel} mt-8`}>
                    Available times ·{" "}
                    <span className="text-white/80">
                      {ZONES.find((z) => z.id === zone)?.label}
                    </span>
                  </span>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {TIMES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        disabled={day === null}
                        onClick={() => setTime(t)}
                        aria-pressed={time === t}
                        className={`rounded-full border py-2.5 text-sm transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-30 ${
                          time === t
                            ? "border-white bg-white font-semibold text-black"
                            : "border-white/10 text-white/70 hover:border-white/30 hover:text-white"
                        }`}
                      >
                        {to12h(t)}
                      </button>
                    ))}
                  </div>

                  <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <label className="relative flex items-center gap-2 rounded-full border border-white/10 py-2 pl-4 pr-9 text-sm text-white/70">
                      <FaGlobeEurope className="shrink-0 text-white/40" />
                      <span className="sr-only">Time zone</span>
                      <select
                        value={zone}
                        onChange={(e) => setZone(e.target.value)}
                        className="cursor-pointer appearance-none bg-transparent outline-none"
                      >
                        {ZONES.map((z) => (
                          <option
                            key={z.id}
                            value={z.id}
                            className="bg-neutral-900"
                          >
                            {z.label}
                          </option>
                        ))}
                      </select>
                      <FaChevronDown className="pointer-events-none absolute right-3.5 h-3 w-3 text-white/40" />
                    </label>
                    <button
                      type="button"
                      disabled={day === null || !time}
                      onClick={() => setStep(2)}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 font-semibold text-black transition-colors duration-300 hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-black"
                    >
                      Continue <FaArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="step2"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.3 }}
                >
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors hover:text-white"
                  >
                    <FaArrowLeft className="h-3 w-3" /> Step 2 of 2
                  </button>
                  <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                    About you<span className="text-red-500">.</span>
                  </h2>
                  <p className="mt-2 text-sm text-white/50">{slotLabel}</p>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <label>
                      <span className={fieldLabel}>Full name</span>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                        className={input}
                      />
                    </label>
                    <label>
                      <span className={fieldLabel}>Phone number</span>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                        className={input}
                      />
                    </label>
                    <label>
                      <span className={fieldLabel}>Email address</span>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                        className={input}
                      />
                    </label>
                    <label>
                      <span className={fieldLabel}>What can we help with?</span>
                      <span className="relative block">
                        <select
                          name="inquiryType"
                          value={form.inquiryType}
                          onChange={handleChange}
                          required
                          className={`${input} cursor-pointer appearance-none pr-10`}
                        >
                          <option value="" disabled className="bg-neutral-900">
                            Select a service
                          </option>
                          <option
                            value="Film Production"
                            className="bg-neutral-900"
                          >
                            Film Production
                          </option>
                          <option
                            value="Software Development"
                            className="bg-neutral-900"
                          >
                            Software Development
                          </option>
                          <option value="Marketing" className="bg-neutral-900">
                            Marketing
                          </option>
                        </select>
                        <FaChevronDown className="pointer-events-none absolute right-4 top-1/2 h-3 w-3 -translate-y-1/2 text-white/40" />
                      </span>
                    </label>
                    <label className="sm:col-span-2">
                      <span className={fieldLabel}>Message</span>
                      <textarea
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        required
                        placeholder="Tell us about the project, your goals and your timeline"
                        className={`${input} resize-none`}
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="mt-8 w-full rounded-xl bg-gradient-to-r from-red-700 to-red-500 py-4 font-semibold text-white transition-opacity duration-300 hover:opacity-90 disabled:opacity-60"
                  >
                    {status === "submitting" ? "Sending…" : "Send Message"}
                  </button>
                  {status === "error" && (
                    <p role="alert" className="mt-4 text-sm text-red-400">
                      Please fill in your name, email, service and message.
                    </p>
                  )}
                  {status === "failed" && (
                    <p role="alert" className="mt-4 text-sm text-red-400">
                      Sorry, your message didn&apos;t send. Please try again, or
                      message us on WhatsApp.
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="px-3 pb-3 md:px-4 md:pb-4">
        <div className="h-[50vh] min-h-[360px] overflow-hidden rounded-[28px] md:rounded-[36px]">
          <iframe
            title="Birthgiver Film Productions, Seymour Road, London"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2479.231221193306!2d-0.12267682337651047!3d51.582315771832815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761b947c49b085%3A0xc3f58a36916578a1!2sSeymour%20Rd%2C%20London%20N8%200BH%2C%20UK!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full grayscale invert-[.9] contrast-[.9]"
          />
        </div>
      </section>
    </main>
  );
}
