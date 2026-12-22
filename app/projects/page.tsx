import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectsArchive from "@/components/ProjectsArchive";
import { EditorialMaskText, FadeUp } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Projects Archive",
  description:
    "Complete archive of production full-stack platforms, internal CRMs, and e-commerce builds by Md Dilshad Alam — Creators Kit, Zinmatt Support CRM, Zinmatt Foundation, Zinmatt Courses, Snitch, LensLoom, and Urban Threads.",
  alternates: {
    canonical: "https://dilshadalam.com/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div className="relative overflow-hidden bg-[#0A0505] pt-28 pb-24 text-[#E6D8C5] sm:pt-36">
      <div
        aria-hidden="true"
        className="glow-crimson-edge pointer-events-none absolute inset-0 opacity-75"
      />

      <section className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeUp immediate>
          <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[#8D0004] uppercase">
            ARCHIVE · 01—07
          </p>
        </FadeUp>

        <div className="mt-3 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <h1 className="font-editorial text-5xl leading-[0.94] font-normal tracking-tight text-[#E6D8C5] uppercase sm:text-7xl lg:text-8xl">
              <EditorialMaskText immediate delay={0.05}>
                SELECTED &amp;
              </EditorialMaskText>
              <EditorialMaskText immediate delay={0.12}>
                <span className="italic">ARCHIVED WORKS.</span>
              </EditorialMaskText>
            </h1>
          </div>

          <FadeUp immediate delay={0.18} className="md:col-span-4 md:text-right">
            <p className="text-sm leading-relaxed text-[#A89F94]">
              Filter by domain or search any stack keyword to explore production
              storefronts, internal CRMs, and full-stack case studies.
            </p>
          </FadeUp>
        </div>

        <div className="mt-12">
          <ProjectsArchive />
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#E6D8C5]/12 pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8D0004] uppercase">
              COMMISSION NEW WORK
            </p>
            <p className="font-editorial mt-1 text-2xl text-[#E6D8C5]">
              Ready to ship your next platform?
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#8D0004] bg-[#8D0004] px-6 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#E6D8C5] uppercase transition-colors hover:bg-[#B00006]"
          >
            Start a Brief
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
