"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { PROOF_QUOTES } from "@/data/projects";
import { EDITORIAL_EASE, EditorialMaskText } from "@/components/MotionPrimitives";

export default function TestimonialsBand() {
  const trackItems = [...PROOF_QUOTES, ...PROOF_QUOTES];

  return (
    <section className="relative overflow-hidden border-b border-[#E6D8C5]/12 bg-[#120708] py-20 text-[#E6D8C5] sm:py-28">
      <div
        aria-hidden="true"
        className="glow-crimson-left pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="glow-crimson-edge pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[#8D0004] uppercase">
              DELIVERY PROOF &amp; FEEDBACK
            </p>
            <h2 className="font-reel mt-2 text-5xl leading-[0.88] font-extrabold tracking-tight text-[#E6D8C5] uppercase sm:text-7xl lg:text-8xl">
              <EditorialMaskText>WHAT CLIENTS ARE SAYING</EditorialMaskText>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#A89F94] md:text-right">
            Outcomes reported across live storefronts, role-based internal CRMs,
            and non-profit donation hubs.
          </p>
        </div>
      </div>

      {/* Horizontal Marquee of Rounded Pill-Bordered Quote Cards */}
      <div className="marquee-pause relative z-10 mt-12">
        <div className="animate-marquee-slower flex items-stretch gap-5 px-5">
          {trackItems.map((item, idx) => (
            <motion.article
              key={`${item.initials}-${idx}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="flex w-[320px] shrink-0 flex-col justify-between rounded-[28px] border border-[#E6D8C5]/16 bg-[#0A0505]/85 p-6 transition-colors duration-300 hover:border-[#8D0004]/75 sm:w-[400px] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech rounded-full border border-[#8D0004]/55 bg-[#8D0004]/18 px-3 py-1 text-[10px] tracking-[0.18em] text-[#E6D8C5] uppercase">
                    {item.tag}
                  </span>
                  <Quote className="h-4 w-4 text-[#8D0004]" />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#E6D8C5]/88 sm:text-[15px]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-[#E6D8C5]/12 pt-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#8D0004]/70 bg-gradient-to-br from-[#8D0004] to-[#260607] font-reel text-base font-bold tracking-wider text-[#E6D8C5]">
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#E6D8C5]">
                    {item.name}
                  </p>
                  <p className="font-mono-tech text-[10px] tracking-wider text-[#A89F94]">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
