import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectsArchive from "@/components/ProjectsArchive";
import { EditorialMaskText, FadeUp } from "@/components/MotionPrimitives";

export const metadata = {
  title: "Projects Archive",
  description:
    "Complete archive of production full-stack platforms, internal CRMs, and e-commerce builds by Md Dilshad Alam — Creators Kit, Zinmatt Support CRM, Zinmatt Foundation, Zinmatt Courses, Snitch, LensLoom, and Urban Threads.",
  alternates: {
    canonical: "https://dilshadalam.com/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div className="bg-[#F6F1EA] text-[#1F1C18]">
      {/* Dark Espresso-Obsidian Editorial Masthead */}
      <section className="relative overflow-hidden border-b border-[#E6D8C5]/12 bg-[#120708] pt-28 pb-16 text-[#E6D8C5] sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="glow-crimson-edge pointer-events-none absolute inset-0 opacity-80"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeUp immediate>
            <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[#8D0004] uppercase">
              COMPLETE ARCHIVE · PLATES 01—06
            </p>
          </FadeUp>

          <div className="mt-3 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h1 className="font-reel text-6xl leading-[0.86] font-extrabold tracking-tight text-[#E6D8C5] uppercase sm:text-8xl lg:text-[104px]">
                <EditorialMaskText immediate delay={0.05}>
                  PROJECTS ARCHIVE
                </EditorialMaskText>
              </h1>
            </div>

            <FadeUp
              immediate
              delay={0.18}
              className="md:col-span-4 md:text-right"
            >
              <p className="text-sm leading-relaxed text-[#A89F94]">
                Filter by domain or search any stack keyword to inspect live
                storefronts, internal CRMs, and full-stack case studies.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Warm Cream Archive Body (#F6F1EA) */}
      <section className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-20 pb-24 sm:px-8 lg:px-10">
        <ProjectsArchive layoutIdPrefix="projects-page-filter" />

        <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#1F1C18]/15 bg-[#EFE7DC] p-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
              NEXT BUILD · PLATE 07
            </p>
            <p className="font-reel mt-1 text-3xl font-extrabold text-[#1F1C18] uppercase sm:text-4xl">
              READY TO SHIP YOUR PLATFORM?
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#8D0004] px-7 py-3.5 text-[11px] font-bold tracking-[0.22em] text-[#F6F1EA] uppercase transition-colors hover:bg-[#6E0003]"
          >
            START A BRIEF
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
