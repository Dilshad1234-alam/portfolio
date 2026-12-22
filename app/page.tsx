import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECTS,
  JOURNEY_ITEMS,
  PROFILE,
} from "@/data/projects";
import HeroSection from "@/components/HeroSection";
import ServicesArchitectureBand from "@/components/ServicesArchitectureBand";
import { EditorialMaskText, FadeUp } from "@/components/MotionPrimitives";

export default function HomePage() {
  return (
    <div className="bg-[#0A0505] text-[#E6D8C5]">
      {/* =====================================================================
          1. DARK CINEMATIC LUXURY HERO
         ===================================================================== */}
      <HeroSection />

      {/* =====================================================================
          2. EDITORIAL PROJECT INDEX (FULL-WIDTH ROWS WITH CRIMSON HOVER REVEAL)
         ===================================================================== */}
      <section
        id="work"
        className="relative scroll-mt-20 overflow-hidden border-b border-[#E6D8C5]/10 bg-[#0A0505]"
      >
        <div
          aria-hidden="true"
          className="glow-crimson-edge pointer-events-none absolute inset-0 opacity-85"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          {/* Section Header */}
          <div className="grid grid-cols-1 gap-6 border-b border-[#E6D8C5]/12 pb-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[#8D0004] uppercase">
                01 / SELECTED WORKS
              </p>
              <h2 className="font-editorial mt-3 text-4xl leading-[0.96] font-normal tracking-tight text-[#E6D8C5] uppercase sm:text-6xl lg:text-7xl">
                <EditorialMaskText>PRODUCTION PLATFORMS</EditorialMaskText>
                <EditorialMaskText delay={0.08}>
                  <span className="italic text-[#E6D8C5]/90">
                    BUILT TO PERFORM.
                  </span>
                </EditorialMaskText>
              </h2>
            </div>

            <div className="md:col-span-4 md:text-right">
              <p className="text-sm leading-relaxed text-[#A89F94]">
                Flagship e-commerce, internal operations CRM, and non-profit
                platforms engineered from database schema to live custom domain.
              </p>
              <Link
                href="/projects"
                className="font-mono-tech mt-4 inline-flex items-center gap-1.5 border-b border-[#8D0004] pb-0.5 text-[11px] tracking-[0.22em] text-[#E6D8C5] uppercase transition-colors hover:text-[#8D0004]"
              >
                VIEW ALL 07 PROJECTS
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Alternating Full-Width Featured Project Rows (01–03) */}
          <div className="divide-y divide-[#E6D8C5]/12 border-b border-[#E6D8C5]/12">
            {FEATURED_PROJECTS.map((project, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={project.slug}
                  className="group relative -mx-5 px-5 py-12 transition-all duration-500 hover:bg-gradient-to-r hover:from-[#8D0004]/18 hover:via-[#8D0004]/7 hover:to-transparent sm:-mx-8 sm:px-8 sm:py-16 lg:-mx-10 lg:px-10"
                >
                  {/* Subtle left crimson hairline accent on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-[#8D0004] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <FadeUp delay={idx * 0.05}>
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                      {/* Number & Title Block */}
                      <div
                        className={
                          reversed
                            ? "lg:order-2 lg:col-span-6 lg:pl-6"
                            : "lg:col-span-6 lg:pr-6"
                        }
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono-tech text-xs tracking-[0.24em] text-[#8D0004]">
                            {project.plate}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-px w-8 bg-[#E6D8C5]/20 transition-all duration-300 group-hover:w-12 group-hover:bg-[#8D0004]"
                          />
                          <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#A89F94] uppercase">
                            {project.category} · {project.year}
                          </span>
                        </div>

                        <h3 className="font-editorial mt-4 text-4xl leading-[0.95] font-medium tracking-tight text-[#E6D8C5] uppercase transition-transform duration-300 group-hover:translate-x-1.5 sm:text-5xl lg:text-6xl">
                          <Link href={`/projects/${project.slug}`}>
                            {project.title}
                          </Link>
                        </h3>

                        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A89F94] sm:text-base">
                          {project.summary}
                        </p>

                        <p className="font-mono-tech mt-5 text-[11px] tracking-wider text-[#E6D8C5]/65">
                          {project.stack.join("  ·  ")}
                        </p>
                      </div>

                      {/* Technical Spec & Actions Block */}
                      <div
                        className={
                          reversed
                            ? "lg:order-1 lg:col-span-6"
                            : "lg:col-span-6"
                        }
                      >
                        <div className="border border-[#E6D8C5]/12 bg-[#120808]/85 p-6 transition-colors duration-300 group-hover:border-[#8D0004]/55 sm:p-7">
                          <div className="flex items-center justify-between border-b border-[#E6D8C5]/10 pb-3">
                            <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8D0004] uppercase">
                              {project.plateSpec.eyebrow}
                            </span>
                            <span className="font-mono-tech text-[10px] tracking-widest text-[#A89F94] uppercase">
                              {project.liveLabel}
                            </span>
                          </div>

                          <div className="mt-4 space-y-2">
                            {project.plateSpec.lines.map((line) => (
                              <p
                                key={line}
                                className="font-mono-tech text-xs leading-relaxed text-[#E6D8C5]/82"
                              >
                                {line}
                              </p>
                            ))}
                          </div>

                          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6D8C5]/10 pt-5">
                            <Link
                              href={`/projects/${project.slug}`}
                              className="inline-flex items-center gap-2 rounded-full border border-[#8D0004]/65 px-5 py-2.5 text-[11px] font-medium tracking-[0.2em] text-[#E6D8C5] uppercase transition-all duration-300 hover:bg-[#8D0004]"
                            >
                              CASE STUDY
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>

                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[#A89F94] transition-colors hover:text-[#E6D8C5]"
                              >
                                Visit Live
                                <ExternalLink className="h-3.5 w-3.5 text-[#8D0004]" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </FadeUp>
                </article>
              );
            })}
          </div>

          {/* Extra Builds Compact Editorial Index (04–07) */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.26em] text-[#8D0004] uppercase">
                  MORE PRODUCTION BUILDS &amp; COMMERCE (04—07)
                </p>
                <h3 className="font-editorial mt-1.5 text-2xl font-normal text-[#E6D8C5] uppercase sm:text-3xl">
                  Archive Highlights
                </h3>
              </div>
              <Link
                href="/projects"
                className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] text-[#A89F94] uppercase transition-colors hover:text-[#E6D8C5]"
              >
                FILTER FULL ARCHIVE
                <ArrowRight className="h-3.5 w-3.5 text-[#8D0004]" />
              </Link>
            </div>

            <div className="mt-6 divide-y divide-[#E6D8C5]/10 border-t border-b border-[#E6D8C5]/10">
              {ADDITIONAL_PROJECTS.map((project) => (
                <div
                  key={project.slug}
                  className="group grid grid-cols-1 items-baseline gap-3 py-5 transition-colors duration-300 hover:bg-[#8D0004]/10 sm:grid-cols-12 sm:px-4"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-4">
                    <span className="font-mono-tech text-[11px] text-[#8D0004]">
                      {project.plate}
                    </span>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="font-editorial text-xl tracking-tight text-[#E6D8C5] uppercase transition-colors group-hover:text-white sm:text-2xl"
                    >
                      {project.title}
                    </Link>
                  </div>

                  <p className="text-sm text-[#A89F94] sm:col-span-5">
                    {project.shortTagline}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 sm:col-span-3 sm:justify-end">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-tech inline-flex items-center gap-1 text-[11px] text-[#A89F94] transition-colors hover:text-[#E6D8C5]"
                      >
                        {project.liveLabel}
                        <ArrowUpRight className="h-3 w-3 text-[#8D0004]" />
                      </a>
                    )}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="font-mono-tech rounded-full border border-[#E6D8C5]/18 px-3 py-1 text-[10px] tracking-widest text-[#E6D8C5] uppercase transition-colors hover:border-[#8D0004] hover:bg-[#8D0004]"
                    >
                      Inspect
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. SERVICES & ARCHITECTURE BAND
         ===================================================================== */}
      <section
        id="services"
        className="scroll-mt-20 border-b border-[#E6D8C5]/10 bg-[#0D0606]"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[#8D0004] uppercase">
                02 / CAPABILITIES &amp; ARCHITECTURE
              </p>
              <h2 className="font-editorial mt-3 text-4xl leading-[0.96] font-normal tracking-tight text-[#E6D8C5] uppercase sm:text-6xl lg:text-7xl">
                <EditorialMaskText>ENGINEERED FOR</EditorialMaskText>
                <EditorialMaskText delay={0.08}>
                  <span className="italic">SCALE &amp; CONVERSION.</span>
                </EditorialMaskText>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#A89F94] md:col-span-4 md:text-right">
              Switch between my full-stack delivery disciplines and the backend
              systems protecting payments, permissions, and query speed.
            </p>
          </div>

          <div className="mt-12">
            <ServicesArchitectureBand />
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. JOURNEY SUMMARY BAND
         ===================================================================== */}
      <section className="border-b border-[#E6D8C5]/10 bg-[#0A0505]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <div className="grid grid-cols-1 gap-6 border-b border-[#E6D8C5]/12 pb-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[#8D0004] uppercase">
                03 / EXPERIENCE &amp; EDUCATION
              </p>
              <h2 className="font-editorial mt-3 text-4xl leading-[0.96] font-normal tracking-tight text-[#E6D8C5] uppercase sm:text-6xl">
                <EditorialMaskText>JOURNEY SO FAR.</EditorialMaskText>
              </h2>
            </div>
            <div className="md:col-span-4 md:text-right">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#8D0004]/60 px-5 py-2.5 text-[11px] font-medium tracking-[0.2em] text-[#E6D8C5] uppercase transition-all hover:bg-[#8D0004]"
              >
                FULL BIO &amp; TIMELINE
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="divide-y divide-[#E6D8C5]/10 border-b border-[#E6D8C5]/10">
            {JOURNEY_ITEMS.map((entry, idx) => (
              <FadeUp key={entry.organization} delay={idx * 0.05}>
                <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8D0004] uppercase">
                      {entry.badge}
                    </span>
                    <p className="font-editorial mt-1.5 text-2xl text-[#E6D8C5] sm:text-3xl">
                      {entry.period}
                    </p>
                    <p className="mt-1 text-xs text-[#A89F94]">
                      {entry.location}
                    </p>
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="text-lg font-semibold text-[#E6D8C5] sm:text-xl">
                      {entry.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#8D0004]">
                      {entry.organization}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A89F94]">
                      {entry.summary}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. CLOSING LUXURY CONTACT CTA
         ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0A0505]">
        <div
          aria-hidden="true"
          className="glow-crimson-center pointer-events-none absolute inset-0 opacity-75"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-24 text-center sm:px-8 sm:py-32 lg:px-10">
          <p className="font-mono-tech text-[11px] tracking-[0.28em] text-[#8D0004] uppercase">
            04 / LET&apos;S COLLABORATE
          </p>
          <h2 className="font-editorial mx-auto mt-4 max-w-4xl text-4xl leading-[0.95] font-normal tracking-tight text-[#E6D8C5] uppercase sm:text-6xl lg:text-7xl">
            <EditorialMaskText>HAVE A VISION WORTH</EditorialMaskText>
            <EditorialMaskText delay={0.08}>
              <span className="italic">SHIPPING LIVE?</span>
            </EditorialMaskText>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#A89F94] sm:text-base">
            Available for founder-led web platforms, high-converting e-commerce
            builds, internal CRMs, and full-stack engineering roles worldwide.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#8D0004] bg-[#8D0004] px-7 py-3.5 text-[11px] font-semibold tracking-[0.22em] text-[#E6D8C5] uppercase transition-all hover:bg-[#B00006] hover:shadow-[0_0_32px_rgba(141,0,4,0.55)]"
            >
              START A PROJECT BRIEF
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#E6D8C5]/20 bg-[#0A0505]/60 px-6 py-3.5 text-[11px] font-medium tracking-[0.18em] text-[#E6D8C5] transition-colors hover:border-[#8D0004]"
            >
              <Mail className="h-3.5 w-3.5 text-[#8D0004]" />
              {PROFILE.email}
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-xs tracking-[0.2em] text-[#A89F94] uppercase">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#E6D8C5]"
            >
              <Github className="h-3.5 w-3.5 text-[#8D0004]" />
              GitHub
            </a>
            <span aria-hidden="true" className="text-[#E6D8C5]/20">
              /
            </span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#E6D8C5]"
            >
              <Linkedin className="h-3.5 w-3.5 text-[#8D0004]" />
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
