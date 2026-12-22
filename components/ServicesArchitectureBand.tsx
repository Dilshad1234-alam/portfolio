"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BellRing,
  Cpu,
  Database,
  Globe,
  ShieldCheck,
  Webhook,
} from "lucide-react";
import { ARCHITECTURE_BLUEPRINT, LIVE_OUTPUT_STACK } from "@/data/projects";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

type Mode = "services" | "architecture";

export default function ServicesArchitectureBand() {
  const [mode, setMode] = useState<Mode>("services");

  const activeItems =
    mode === "services" ? LIVE_OUTPUT_STACK : ARCHITECTURE_BLUEPRINT;

  return (
    <div className="space-y-10">
      {/* Mode switcher bar */}
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E6D8C5]/12 pb-6 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Toggle Services Stack or System Architecture"
          className="inline-flex rounded-full border border-[#E6D8C5]/15 bg-[#130909] p-1"
        >
          {(
            [
              { id: "services", label: "Services & Stack", icon: Globe },
              { id: "architecture", label: "Architecture", icon: Cpu },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = mode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setMode(tab.id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                  isActive
                    ? "text-[#E6D8C5]"
                    : "text-[#A89F94] hover:text-[#E6D8C5]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="services-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-[#8D0004] bg-[#8D0004]"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A89F94]/70 uppercase">
          {mode === "services"
            ? "MERN · NEXT.JS · RAZORPAY · BREVO · DNS"
            : "RBAC · INDEXED ATLAS · IDEMPOTENT WEBHOOKS · N8N"}
        </p>
      </div>

      {/* Split Layout */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Hairline Editorial Ledger */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
              className="divide-y divide-[#E6D8C5]/10 border-b border-[#E6D8C5]/10"
            >
              {activeItems.map((block) => (
                <div
                  key={block.layer}
                  className="grid grid-cols-1 gap-4 py-7 first:pt-1 sm:grid-cols-12"
                >
                  <div className="sm:col-span-3">
                    <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#8D0004] uppercase">
                      {block.layer}
                    </span>
                  </div>

                  <div className="sm:col-span-9">
                    <h3 className="font-editorial text-2xl font-medium tracking-tight text-[#E6D8C5] sm:text-[28px]">
                      {block.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A89F94]">
                      {block.note}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {block.items.map((item) => (
                        <span
                          key={item}
                          className="font-mono-tech rounded-full border border-[#E6D8C5]/14 bg-[#130909] px-3 py-1 text-[11px] text-[#E6D8C5]/85"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Obsidian Blueprint Specimen */}
        <div className="lg:col-span-5">
          <div className="bg-luxury-grid sticky top-28 border border-[#E6D8C5]/12 bg-[#120808] p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-[#E6D8C5]/12 pb-3.5">
              <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8D0004] uppercase">
                {mode === "services"
                  ? "LIVE PRODUCTION INFRA"
                  : "SYSTEM ARCHITECTURE FLOW"}
              </span>
              <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] tracking-widest text-[#E6D8C5]/70 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8D0004] shadow-[0_0_8px_#8D0004]" />
                ACTIVE
              </span>
            </div>

            <AnimatePresence mode="wait">
              {mode === "services" ? (
                <motion.div
                  key="live-spec"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5 space-y-5"
                >
                  <ul className="divide-y divide-[#E6D8C5]/10 text-xs">
                    {[
                      {
                        domain: "creatorskithub.com",
                        detail: "Next.js · Vercel · GoDaddy DNS",
                      },
                      {
                        domain: "support.zinmatt.com",
                        detail: "RBAC CRM · Vercel · Cloudflare",
                      },
                      {
                        domain: "zinmatt.org",
                        detail: "CMS · Razorpay · Brevo · Hostinger",
                      },
                      {
                        domain: "mahakumbh-courses.zinmatt.com",
                        detail: "Brevo OTP · Bundle Coupons",
                      },
                      {
                        domain: "lensloom.in",
                        detail: "Next.js · MongoDB · Cinema Player",
                      },
                    ].map((row) => (
                      <li
                        key={row.domain}
                        className="flex flex-wrap items-center justify-between gap-2 py-3"
                      >
                        <span className="font-mono-tech text-[#E6D8C5]">
                          {row.domain}
                        </span>
                        <span className="text-[11px] text-[#A89F94]">
                          {row.detail}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-2 divide-x divide-[#E6D8C5]/12 border-t border-[#E6D8C5]/12 pt-5">
                    <div className="pr-4">
                      <p className="font-editorial text-3xl text-[#E6D8C5]">
                        0%
                      </p>
                      <p className="mt-1 text-[11px] text-[#A89F94]">
                        Hardcoded store catalog data
                      </p>
                    </div>
                    <div className="pl-4">
                      <p className="font-editorial text-3xl text-[#E6D8C5]">
                        07
                      </p>
                      <p className="mt-1 text-[11px] text-[#A89F94]">
                        Shipped full-stack &amp; commerce builds
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="arch-spec"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5 space-y-0"
                >
                  {[
                    {
                      icon: ShieldCheck,
                      title: "01 · RBAC & CORS Gate",
                      detail:
                        "Scoped JWT sessions isolate Team Member & HOD/Admin portals behind strict origin locks.",
                    },
                    {
                      icon: Database,
                      title: "02 · Indexed MongoDB Atlas",
                      detail:
                        "Compound indexes power instant repeat-student timelines and date/batch analytics.",
                    },
                    {
                      icon: Webhook,
                      title: "03 · Idempotent Razorpay + Brevo",
                      detail:
                        "HMAC-verified orders trigger non-blocking Brevo receipts & 6-digit OTP emails.",
                    },
                    {
                      icon: BellRing,
                      title: "04 · Planned: n8n + WhatsApp Cloud API",
                      detail:
                        "Event-driven operational alerts push CRM escalations and live orders instantly.",
                    },
                  ].map((node, idx) => {
                    const Icon = node.icon;
                    return (
                      <div key={node.title}>
                        <div className="border border-[#E6D8C5]/12 bg-[#0A0505]/80 p-4">
                          <div className="flex items-center gap-2.5">
                            <Icon className="h-3.5 w-3.5 text-[#8D0004]" />
                            <span className="font-mono-tech text-[11px] tracking-wider text-[#E6D8C5]">
                              {node.title}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#A89F94]">
                            {node.detail}
                          </p>
                        </div>
                        {idx < 3 && (
                          <div
                            aria-hidden="true"
                            className="mx-auto h-4 w-px bg-[#8D0004]/65"
                          />
                        )}
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
