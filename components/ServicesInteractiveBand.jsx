"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES_LIST } from "@/data/projects";
import { EDITORIAL_EASE, EditorialMaskText } from "@/components/MotionPrimitives";

const SERVICE_DEEP_SPECS = {
  "01": {
    eyebrow: "FRONTEND & STOREFRONTS",
    highlight: "Fast SSR/SSG platforms with tactile editorial motion.",
    points: [
      "Next.js App Router & React architectures built for SEO and conversion",
      "Responsive mobile-first Tailwind CSS systems with Framer Motion choreography",
      "Custom Shopify collections & slide-over cart drawers (Urban Threads)",
    ],
    proofLink: { label: "Inspect Creators Kit", href: "/projects/creators-kit" },
  },
  "02": {
    eyebrow: "AUTH, RBAC & PAYMENTS",
    highlight: "Tamper-proof checkouts and strict role boundaries.",
    points: [
      "Separate Team Member & HOD/Admin portals backed by scoped JWT guards",
      "Google OAuth 2.0 + rate-limited Brevo 6-digit email OTP verification",
      "Server-verified Razorpay checkout & idempotent HMAC payment webhooks",
    ],
    proofLink: {
      label: "Inspect Zinmatt Courses",
      href: "/projects/zinmatt-courses",
    },
  },
  "03": {
    eyebrow: "CMS, DATA & INFRASTRUCTURE",
    highlight: "Zero hardcoded catalog copy from database to custom DNS.",
    points: [
      "Full CRUD Admin CMS panels (Initiatives, Impact, Gallery, Marquee, Bundles)",
      "Indexed MongoDB Atlas queries for repeat-student timelines & CSV exports",
      "CORS-hardened Vercel/Hostinger deploys on Cloudflare/GoDaddy DNS + planned n8n WhatsApp alerts",
    ],
    proofLink: {
      label: "Inspect Zinmatt Foundation",
      href: "/projects/zinmatt-foundation",
    },
  },
};

export default function ServicesInteractiveBand() {
  const [activeNumber, setActiveNumber] = useState("01");
  const activeService =
    SERVICES_LIST.find((s) => s.number === activeNumber) || SERVICES_LIST[0];
  const activeSpec = SERVICE_DEEP_SPECS[activeNumber] || SERVICE_DEEP_SPECS["01"];

  return (
    <section
      id="services"
      className="relative scroll-mt-20 overflow-hidden border-b border-[#E6D8C5]/12 bg-[#120708] py-20 text-[#E6D8C5] sm:py-28"
    >
      {/* Subtle deep crimson radial ambient lighting */}
      <div
        aria-hidden="true"
        className="glow-crimson-edge pointer-events-none absolute inset-0 opacity-90"
      />
      <div
        aria-hidden="true"
        className="glow-crimson-left pointer-events-none absolute inset-0 opacity-55"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E6D8C5]/14 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[#8D0004] uppercase">
              DARK CONTRAST CHAPTER · SERVICES &amp; STACK
            </p>
            <h2 className="font-reel mt-2 text-6xl leading-[0.86] font-extrabold tracking-tight text-[#E6D8C5] uppercase sm:text-8xl lg:text-[100px]">
              <EditorialMaskText>SERVICES &amp; STACK</EditorialMaskText>
            </h2>
          </div>

          {/* Interactive layoutId selector pills */}
          <div
            role="tablist"
            aria-label="Select service discipline"
            className="inline-flex rounded-full border border-[#E6D8C5]/18 bg-[#0A0505]/70 p-1"
          >
            {SERVICES_LIST.map((service) => {
              const isActive = activeNumber === service.number;
              return (
                <button
                  key={service.number}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveNumber(service.number)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 font-mono-tech text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors ${
                    isActive
                      ? "text-[#F6F1EA]"
                      : "text-[#A89F94] hover:text-[#E6D8C5]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-pill-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-[#8D0004]"
                    />
                  )}
                  <span className="relative z-10">{service.number}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Numbered 01–03 Interactive Rows + Live Spec Drawer */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Numbered 01–03 Interactive Rows with layoutId active highlight */}
          <div className="divide-y divide-[#E6D8C5]/14 border-b border-[#E6D8C5]/14 lg:col-span-7">
            {SERVICES_LIST.map((service) => {
              const isActive = activeNumber === service.number;
              return (
                <button
                  key={service.number}
                  type="button"
                  onClick={() => setActiveNumber(service.number)}
                  className="group relative block w-full cursor-pointer py-7 text-left transition-colors sm:px-4"
                >
                  {isActive && (
                    <motion.div
                      layoutId="service-row-highlight"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 32,
                      }}
                      className="pointer-events-none absolute inset-0 rounded-2xl border border-[#8D0004]/60 bg-[#8D0004]/14"
                    />
                  )}

                  <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-reel text-3xl font-extrabold transition-colors sm:text-4xl ${
                          isActive
                            ? "text-[#8D0004]"
                            : "text-[#E6D8C5]/35 group-hover:text-[#8D0004]"
                        }`}
                      >
                        {service.number}
                      </span>
                      <h3
                        className={`font-reel text-3xl leading-[0.94] font-extrabold tracking-tight uppercase transition-colors sm:text-4xl ${
                          isActive
                            ? "text-[#E6D8C5]"
                            : "text-[#E6D8C5]/75 group-hover:text-[#E6D8C5]"
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#A89F94] uppercase">
                      {isActive ? "ACTIVE SPEC" : "INSPECT →"}
                    </span>
                  </div>

                  <p className="relative z-10 mt-3 text-sm leading-relaxed text-[#A89F94]">
                    {service.summary}
                  </p>

                  <div className="relative z-10 mt-4 flex flex-wrap gap-2">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="font-mono-tech rounded-full border border-[#E6D8C5]/15 bg-[#0A0505]/75 px-3 py-1 text-[10px] tracking-wider text-[#E6D8C5]/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live Detail Specimen Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl border border-[#E6D8C5]/15 bg-[#0A0505]/85 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#E6D8C5]/12 pb-3.5">
                <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8D0004] uppercase">
                  SPEC {activeService.number} · {activeSpec.eyebrow}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#8D0004] shadow-[0_0_10px_#8D0004]" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNumber}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="mt-6"
                >
                  <h4 className="font-editorial text-2xl leading-snug text-[#E6D8C5] sm:text-3xl">
                    {activeSpec.highlight}
                  </h4>

                  <ul className="mt-6 space-y-3.5 border-t border-[#E6D8C5]/10 pt-5">
                    {activeSpec.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A89F94]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8D0004]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 border-t border-[#E6D8C5]/10 pt-5">
                    <Link
                      href={activeSpec.proofLink.href}
                      className="group inline-flex items-center gap-2 rounded-full border border-[#8D0004]/70 bg-[#8D0004]/20 px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#E6D8C5] uppercase transition-all hover:bg-[#8D0004]"
                    >
                      {activeSpec.proofLink.label}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
