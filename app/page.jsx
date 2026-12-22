import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { JOURNEY_ITEMS, PROFILE } from "@/data/projects";
import HeroSection from "@/components/HeroSection";
import BrandStackMarquee from "@/components/BrandStackMarquee";
import ServicesInteractiveBand from "@/components/ServicesInteractiveBand";
import StackedProjectsShowcase from "@/components/StackedProjectsShowcase";
import TestimonialsBand from "@/components/TestimonialsBand";
import HomeContactSplit from "@/components/HomeContactSplit";
import {
  EditorialMaskText,
  FadeUp,
  ParallaxPlate,
} from "@/components/MotionPrimitives";

const ABOUT_STATS = [
  { value: "07+", label: "Shipped Production & Commerce Builds" },
  { value: "0%", label: "Hardcoded Storefront Catalog Copy" },
  { value: "7.9", label: "B.Tech CSE CGPA · MACET Patna" },
  { value: "FULL", label: "Schema to Custom DNS Ownership" },
];

export default function HomePage() {
  return (
    <div className="bg-[#F6F1EA] text-[#1F1C18]">
      {/* =====================================================================
          HERO SECTION (UNTOUCHED)
         ===================================================================== */}
      <HeroSection />

      {/* =====================================================================
          1. MARQUEE + 4 PROJECT PLATES BAND (bg-[#F6F1EA])
         ===================================================================== */}
      <BrandStackMarquee />

      {/* =====================================================================
          2. ABOUT & BIO BAND (bg-[#EFE7DC]) — RICH 12-COLUMN EDITORIAL SPREAD
         ===================================================================== */}
      <section
        id="about"
        className="relative overflow-hidden border-b border-[#1F1C18]/15 bg-[#EFE7DC] py-16 text-[#1F1C18] sm:py-24"
      >
        {/* Subtle decorative glossy 3D spheres cleanly anchored on the left */}
        <ParallaxPlate
          offset={22}
          className="pointer-events-none absolute -top-6 -left-14 z-0 hidden md:block lg:-left-10"
        >
          <div
            aria-hidden="true"
            className="orb-crimson-gloss h-32 w-32 rounded-full opacity-75 lg:h-40 lg:w-40"
          />
        </ParallaxPlate>

        <ParallaxPlate
          offset={-16}
          className="pointer-events-none absolute bottom-10 -left-6 z-0 hidden md:block lg:left-6"
        >
          <div
            aria-hidden="true"
            className="orb-obsidian-gloss h-16 w-16 rounded-full opacity-65 lg:h-20 lg:w-20"
          />
        </ParallaxPlate>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Bold ABOUT ME + Rich Biography + Pills + CTAs */}
            <div className="lg:col-span-7">
              <FadeUp>
                <p className="font-mono-tech text-[11px] font-semibold tracking-[0.28em] text-[#8D0004] uppercase">
                  INDEPENDENT FULL-STACK DEVELOPER · PATNA, INDIA
                </p>
              </FadeUp>

              <h2 className="font-reel mt-2 text-6xl leading-[0.86] font-extrabold tracking-[-0.02em] text-[#1F1C18] uppercase sm:text-8xl lg:text-[96px]">
                <EditorialMaskText>ABOUT ME</EditorialMaskText>
              </h2>

              <FadeUp delay={0.08}>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#1F1C18]/85 sm:text-lg">
                  <p>
                    I&apos;m{" "}
                    <strong className="font-semibold text-[#1F1C18]">
                      {PROFILE.fullName}
                    </strong>{" "}
                    — a{" "}
                    <strong className="font-semibold text-[#1F1C18]">
                      B.Tech CSE graduate from MACET Patna (7.9 CGPA)
                    </strong>{" "}
                    and former{" "}
                    <strong className="font-semibold text-[#1F1C18]">
                      Full-Stack Developer Intern at Zystra Technologies
                    </strong>{" "}
                    (April 2026 – July 2026). I specialize in turning complex
                    business workflows into fast, conversion-focused MERN &amp;
                    Next.js web applications.
                  </p>
                  <p>
                    Currently building and deploying full-stack platforms for{" "}
                    <strong className="font-semibold text-[#8D0004]">
                      Zinmatt
                    </strong>{" "}
                    and independent clients — from zero-hardcoded e-commerce
                    storefronts (
                    <span className="font-mono-tech text-sm font-medium text-[#1F1C18]">
                      creatorskithub.com
                    </span>
                    ) and role-isolated student support CRMs (
                    <span className="font-mono-tech text-sm font-medium text-[#1F1C18]">
                      support.zinmatt.com
                    </span>
                    ) to non-profit CMS &amp; Razorpay donation platforms (
                    <span className="font-mono-tech text-sm font-medium text-[#1F1C18]">
                      zinmatt.org
                    </span>
                    ) with automated Brevo OTP &amp; email receipts.
                  </p>
                </div>
              </FadeUp>

              {/* Patna, Bihar & MACET B.Tech CSE pills with #8D0004 borders */}
              <FadeUp delay={0.14}>
                <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-medium text-[#1F1C18]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8D0004]/65 bg-[#F6F1EA] px-4 py-2">
                    <MapPin className="h-3.5 w-3.5 text-[#8D0004]" />
                    Patna, Bihar · Working Worldwide
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8D0004]/65 bg-[#F6F1EA] px-4 py-2">
                    <GraduationCap className="h-3.5 w-3.5 text-[#8D0004]" />
                    MACET B.Tech CSE · 2021–2025 · 7.9 CGPA
                  </span>
                </div>
              </FadeUp>

              {/* Core Stats Grid */}
              <FadeUp delay={0.18}>
                <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {ABOUT_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-[#1F1C18]/15 bg-[#F6F1EA] p-4"
                    >
                      <dt className="font-reel text-3xl leading-none font-extrabold text-[#8D0004] sm:text-4xl">
                        {stat.value}
                      </dt>
                      <dd className="mt-1.5 text-[11px] leading-snug font-medium text-[#1F1C18]/72">
                        {stat.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </FadeUp>

              {/* Crimson CTA + Full Bio Link */}
              <FadeUp delay={0.22}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8D0004] via-[#B8141A] to-[#D63628] px-8 py-4 text-xs font-bold tracking-[0.22em] text-[#F6F1EA] uppercase shadow-[0_14px_34px_-12px_rgba(141,0,4,0.55)] transition-all duration-300 hover:scale-[1.02] hover:brightness-110"
                  >
                    CONTACT ME
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full border border-[#1F1C18]/25 bg-white px-6 py-4 text-xs font-semibold tracking-[0.2em] text-[#1F1C18] uppercase transition-colors hover:border-[#8D0004] hover:text-[#8D0004]"
                  >
                    FULL BIO &amp; RESUME
                    <ArrowUpRight className="h-4 w-4 text-[#8D0004]" />
                  </Link>
                </div>
              </FadeUp>
            </div>

            {/* Right Column: Editorial Journey & Credentials Ledger Card */}
            <FadeUp delay={0.14} className="lg:col-span-5">
              <div className="rounded-3xl border border-[#1F1C18]/15 bg-[#F6F1EA] p-6 shadow-[0_20px_50px_-28px_rgba(31,28,24,0.2)] sm:p-8">
                <div className="flex items-center justify-between border-b border-[#1F1C18]/15 pb-4">
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
                    EXPERIENCE &amp; EDUCATION
                  </span>
                  <span className="font-mono-tech text-[10px] font-medium tracking-widest text-[#1F1C18]/55 uppercase">
                    2021 — 2026
                  </span>
                </div>

                <div className="mt-2 divide-y divide-[#1F1C18]/12">
                  {JOURNEY_ITEMS.map((entry) => {
                    const Icon =
                      entry.badge === "Education"
                        ? GraduationCap
                        : entry.badge === "Internship"
                          ? Code2
                          : Briefcase;
                    return (
                      <div key={entry.organization} className="py-5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#8D0004] uppercase">
                            <Icon className="h-3.5 w-3.5" />
                            {entry.badge}
                          </span>
                          <span className="font-mono-tech text-[10px] font-semibold text-[#1F1C18]/60">
                            {entry.period}
                          </span>
                        </div>
                        <h3 className="mt-2 text-base font-bold text-[#1F1C18]">
                          {entry.role}
                        </h3>
                        <p className="text-xs font-semibold text-[#8D0004]">
                          {entry.organization}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#1F1C18]/75">
                          {entry.summary}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-2 border-t border-[#1F1C18]/12 pt-4">
                  <p className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#1F1C18]/55 uppercase">
                    CORE TOOLKIT
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {[
                      "Next.js",
                      "React",
                      "Node.js",
                      "Express",
                      "MongoDB Atlas",
                      "Razorpay",
                      "Brevo OTP",
                      "Vercel · Cloudflare",
                    ].map((tool) => (
                      <span
                        key={tool}
                        className="font-mono-tech rounded-full border border-[#1F1C18]/14 bg-white px-2.5 py-1 text-[10px] font-medium text-[#1F1C18]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. SERVICES & STACK BAND (bg-[#120708] — DARK CONTRAST + layoutId)
         ===================================================================== */}
      <ServicesInteractiveBand />

      {/* =====================================================================
          4. STACKED PROJECTS SHOWCASE (bg-[#F6F1EA] + ESPRESSO SPECIMEN FRAMES)
         ===================================================================== */}
      <StackedProjectsShowcase />

      {/* =====================================================================
          5. TESTIMONIALS / PROOF MARQUEE (bg-[#120708] — DARK CONTRAST)
         ===================================================================== */}
      <TestimonialsBand />

      {/* =====================================================================
          6. CONTACT SPLIT (bg-[#F6F1EA], #8D0004 CTA ACCENT) -> FOOTER BELOW
         ===================================================================== */}
      <HomeContactSplit />
    </div>
  );
}
