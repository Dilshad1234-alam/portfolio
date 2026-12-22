"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/projects";
import ProjectsArchive from "@/components/ProjectsArchive";
import { EditorialMaskText } from "@/components/MotionPrimitives";

function StackedProjectCard({ project, index, total, progress }) {
  const start = index / total;
  const end = 1;
  const targetScale = 1 - (total - 1 - index) * 0.024;
  const scale = useTransform(progress, [start, end], [1, targetScale]);
  const frames = project.gallery || [];

  return (
    <div
      className="sticky mb-10 last:mb-0"
      style={{ top: `${92 + index * 16}px` }}
    >
      <motion.article
        style={{ scale }}
        className="origin-top overflow-hidden rounded-3xl border border-[#1F1C18]/15 bg-white shadow-[0_24px_60px_-28px_rgba(31,28,24,0.22)] will-change-transform"
      >
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-[#8D0004] via-[#B8141A]/75 to-transparent"
        />

        <div className="p-6 sm:p-9 lg:p-10">
          {/* Card Header Row */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#1F1C18]/12 pb-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-tech rounded-full border border-[#8D0004]/40 bg-[#8D0004]/8 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#8D0004]">
                  {project.plate}
                </span>
                <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#1F1C18]/60 uppercase">
                  {project.category} · {project.year}
                </span>
              </div>

              <h3 className="font-reel mt-3 text-4xl leading-[0.9] font-extrabold tracking-tight text-[#1F1C18] uppercase sm:text-6xl lg:text-7xl">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors hover:text-[#8D0004]"
                >
                  {project.title}
                </Link>
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#1F1C18]/25 bg-[#F6F1EA] px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#1F1C18] uppercase transition-all hover:border-[#8D0004] hover:bg-[#8D0004] hover:text-[#F6F1EA]"
                >
                  LIVE PROJECT
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}

              <Link
                href={`/projects/${project.slug}`}
                className="group inline-flex items-center gap-2 rounded-full bg-[#8D0004] px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#F6F1EA] uppercase transition-all hover:bg-[#6E0003]"
              >
                CASE STUDY
                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Summary & Stack Strip */}
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
            <p className="text-sm leading-relaxed text-[#1F1C18]/78 sm:text-base lg:col-span-7">
              {project.summary}
            </p>
            <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech rounded-full border border-[#1F1C18]/15 bg-[#F6F1EA] px-3 py-1 text-[10px] font-medium tracking-wider text-[#1F1C18]/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* 3 Domain-Matched Visual Imagery Frame Slots */}
          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {frames.map((frame, frameIdx) => (
              <Link
                key={frame.src}
                href={`/projects/${project.slug}`}
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-[#1F1C18]/15 bg-[#120708]"
              >
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0505]/92 via-[#0A0505]/28 to-transparent"
                />

                <div className="absolute top-3 left-3">
                  <span className="font-mono-tech rounded-full border border-white/15 bg-[#0A0505]/70 px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.2em] text-[#E6D8C5] uppercase backdrop-blur-xs">
                    0{frameIdx + 1} · {frame.eyebrow}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                  <p className="font-reel text-xl leading-tight font-bold tracking-wide text-[#F6F1EA] uppercase">
                    {frame.caption}
                  </p>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#E6D8C5]/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function StackedProjectsShowcase() {
  const stackContainerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="work"
      className="relative scroll-mt-24 border-b border-[#1F1C18]/15 bg-[#F6F1EA] text-[#1F1C18]"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-20 sm:px-8 sm:pt-28 lg:px-10">
        {/* Bold Editorial PROJECTS Masthead */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#1F1C18]/15 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-[0.26em] text-[#8D0004] uppercase">
              FEATURED CASE STUDIES · 01—06
            </p>
            <h2 className="font-reel mt-2 text-6xl leading-[0.86] font-extrabold tracking-tight text-[#1F1C18] uppercase sm:text-8xl lg:text-[104px]">
              <EditorialMaskText>PROJECTS</EditorialMaskText>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end md:text-right">
            <p className="max-w-sm text-sm leading-relaxed text-[#1F1C18]/75">
              Six flagship full-stack storefronts, EdTech platforms, wedding
              galleries, non-profit CMS builds, and hospitality demos.
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-[#1F1C18]/25 bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#1F1C18] uppercase transition-all hover:border-[#8D0004] hover:bg-[#8D0004] hover:text-[#F6F1EA]"
            >
              VIEW ALL 06 ARCHIVE
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>
        </div>

        {/* Sticky / Stacked Project Cards (01–06) with extra bottom clearance so Card 06 never clips */}
        <div ref={stackContainerRef} className="relative mt-12 pb-12">
          {FEATURED_PROJECTS.map((project, idx) => (
            <StackedProjectCard
              key={project.slug}
              project={project}
              index={idx}
              total={FEATURED_PROJECTS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>

        {/* MORE IN THE ARCHIVE — Synced 6-Project Filterable Grid with Zero Top Clipping */}
        <div
          id="archive"
          className="scroll-mt-24 border-t border-[#1F1C18]/15 pt-20 pb-24"
        >
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech text-[10px] font-semibold tracking-[0.26em] text-[#8D0004] uppercase">
                COMPLETE INDEX · PLATES 01—06
              </p>
              <h3 className="font-reel mt-1 text-4xl font-extrabold tracking-tight text-[#1F1C18] uppercase sm:text-6xl">
                MORE IN THE ARCHIVE
              </h3>
            </div>
            <Link
              href="/projects"
              className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#1F1C18]/75 uppercase transition-colors hover:text-[#8D0004]"
            >
              OPEN FULL ARCHIVE PAGE
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#8D0004]" />
            </Link>
          </div>

          <ProjectsArchive
            showSearch={false}
            layoutIdPrefix="home-archive-filter"
          />
        </div>
      </div>
    </section>
  );
}
