"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Globe } from "lucide-react";
import InteractivePortrait from "@/components/InteractivePortrait";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-x-clip overflow-y-hidden border-b border-[#E6D8C5]/10 bg-[#0A0505] pt-24 pb-10 sm:pt-28 sm:pb-14">
      {/* Ambient radial deep crimson glows (#8D0004 at ~22-25% opacity) */}
      <div
        aria-hidden="true"
        className="glow-crimson-center pointer-events-none absolute inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 z-[1] h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8D0004]/22 blur-[120px] sm:h-[580px] sm:w-[580px]"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 sm:px-8 lg:px-10">
        {/* =================================================================
            CENTERPIECE: GIANT SERIF "PORTFOLIO" (z-0) + CLICK-TO-ROTATE PORTRAIT (z-10)
           ================================================================= */}
        <div className="relative flex flex-col items-center justify-center pt-4 md:min-h-[62vh] md:pt-6">
          {/* Giant Full-Width Serif Wordmark Behind Portrait (z-0) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className="pointer-events-none relative z-0 w-full text-center select-none"
          >
            <h1 className="font-editorial inline-block w-full origin-center scale-y-[1.14] text-[clamp(3.6rem,16.4vw,15.5rem)] leading-[0.86] font-semibold tracking-[-0.045em] text-[#E6D8C5] uppercase sm:scale-y-[1.2]">
              PORTFOLIO
            </h1>
          </motion.div>

          {/* Click-to-Rotate 3D Multi-Angle Portrait (z-10)
              Stacks cleanly below wordmark on mobile, overlaps center on md+ */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.12, ease: EDITORIAL_EASE }}
            className="relative z-10 mt-6 flex w-full justify-center md:absolute md:inset-x-0 md:-bottom-10 md:mt-0 lg:-bottom-14"
          >
            <InteractivePortrait />
          </motion.div>
        </div>

        {/* =================================================================
            BOTTOM EDITORIAL COLUMNS (z-20)
           ================================================================= */}
        <div className="relative z-20 mt-10 grid grid-cols-1 items-end gap-10 border-t border-[#E6D8C5]/10 pt-8 md:mt-4 md:grid-cols-12 md:border-t-0 md:pt-0">
          {/* Bottom-Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: EDITORIAL_EASE }}
            className="md:col-span-5 lg:col-span-4"
          >
            <p className="text-[10px] font-medium tracking-[0.32em] text-[#A89F94] uppercase">
              INDEPENDENT
            </p>
            <h2 className="font-editorial mt-1.5 text-2xl font-medium tracking-[0.04em] text-[#E6D8C5] uppercase sm:text-3xl">
              FULL-STACK DEVELOPER
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A89F94]">
              I help founders and businesses turn ideas into fast, scalable MERN
              &amp; Next.js web platforms.
            </p>

            <div className="mt-6">
              <Link
                href="#work"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#8D0004]/65 bg-[#0A0505]/70 px-6 py-3 text-[11px] font-medium tracking-[0.22em] text-[#E6D8C5] uppercase backdrop-blur-xs transition-all duration-300 hover:border-[#8D0004] hover:bg-[#8D0004] hover:shadow-[0_0_28px_rgba(141,0,4,0.45)]"
              >
                VIEW MY WORK
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Cursive crimson signature */}
            <p
              aria-label="Dilshad Alam signature"
              className="font-script mt-6 text-4xl leading-none text-[#8D0004] sm:text-5xl"
            >
              Dilshad Alam
            </p>
          </motion.div>

          {/* Center spacer for portrait overlap on desktop */}
          <div className="hidden md:col-span-2 md:block lg:col-span-4" />

          {/* Bottom-Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: EDITORIAL_EASE }}
            className="flex flex-col items-start md:col-span-5 md:items-end md:text-right lg:col-span-4"
          >
            <p className="max-w-xs text-sm leading-relaxed text-[#A89F94] sm:text-[15px]">
              Clean architecture, bold interfaces, and production apps that
              actually convert.
            </p>

            <div className="mt-5 inline-flex items-center gap-2.5 border-t border-[#E6D8C5]/15 pt-4 text-[10px] font-medium tracking-[0.26em] text-[#E6D8C5]/85 uppercase">
              <Globe
                className="h-4 w-4 text-[#8D0004]"
                strokeWidth={1.35}
                aria-hidden="true"
              />
              <span>BASED IN INDIA · WORKING WORLDWIDE</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
