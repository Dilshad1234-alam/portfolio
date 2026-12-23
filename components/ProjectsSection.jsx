"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/projects";
import FadeIn from "@/components/FadeIn";
import LiveProjectButton from "@/components/LiveProjectButton";

function StickyProjectCard({ project, index, totalCards, progress }) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index * (1 / totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  const leftTopImg = project.gallery?.[0] || {
    src: `/projects/${project.slug}-1.jpg`,
    alt: `${project.title} preview 1`,
  };
  const leftBottomImg = project.gallery?.[1] || {
    src: `/projects/${project.slug}-2.jpg`,
    alt: `${project.title} preview 2`,
  };
  const rightTallImg = project.gallery?.[2] || {
    src: `/projects/${project.slug}-3.jpg`,
    alt: `${project.title} preview 3`,
  };

  return (
    <div className="sticky top-24 flex h-[85vh] min-h-[540px] max-h-[820px] items-start justify-center md:top-32">
      <motion.article
        style={{
          scale,
          top: `${index * 28}px`,
        }}
        className="relative flex h-full w-full origin-top flex-col justify-between rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 shadow-[0_-24px_64px_rgba(0,0,0,0.75)] sm:rounded-[50px] sm:p-7 md:rounded-[60px] md:p-10"
      >
        {/* Top Row: Huge Number + Category Label + Title + Actions */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex items-end gap-4 sm:gap-6">
            <span className="hero-heading text-5xl leading-none font-black tabular-nums sm:text-6xl md:text-7xl">
              {project.plate}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-[0.22em] text-[#D7E2EA]/60 uppercase sm:text-sm">
                {project.cardCategory || "Client"}
              </p>
              <h3 className="mt-1 truncate text-2xl leading-none font-bold tracking-tight text-[#D7E2EA] uppercase sm:text-4xl md:text-5xl">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-opacity hover:opacity-80"
                >
                  {project.title}
                </Link>
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <LiveProjectButton
                href={project.liveUrl}
                label="Live Project"
                external
              />
            ) : (
              <LiveProjectButton
                href={`/projects/${project.slug}`}
                label="Live Project"
                external={false}
              />
            )}

            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-xs font-medium tracking-wider text-[#D7E2EA]/85 uppercase transition-colors hover:border-[#D7E2EA] hover:text-white sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <span>Case Study</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>
        </div>

        {/* Bottom Row: 2-Column Image Grid (Left 40% = 2 stacked, Right 60% = 1 tall) */}
        <div className="mt-5 grid min-h-0 flex-1 grid-cols-1 gap-3 sm:mt-7 sm:gap-4 md:grid-cols-12">
          {/* Left Column (40% -> 5 of 12 cols) with 2 stacked images */}
          <div className="grid min-h-0 grid-cols-2 gap-3 sm:gap-4 md:col-span-5 md:grid-cols-1 md:grid-rows-2">
            <Link
              href={`/projects/${project.slug}`}
              className="group relative min-h-[120px] overflow-hidden rounded-[24px] bg-[#161616] sm:rounded-[32px] md:rounded-[40px]"
            >
              <Image
                src={leftTopImg.src}
                alt={leftTopImg.alt}
                fill
                sizes="(max-width: 768px) 50vw, 38vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>

            <Link
              href={`/projects/${project.slug}`}
              className="group relative min-h-[120px] overflow-hidden rounded-[24px] bg-[#161616] sm:rounded-[32px] md:rounded-[40px]"
            >
              <Image
                src={leftBottomImg.src}
                alt={leftBottomImg.alt}
                fill
                sizes="(max-width: 768px) 50vw, 38vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Right Column (60% -> 7 of 12 cols) with 1 tall image */}
          <Link
            href={`/projects/${project.slug}`}
            className="group relative min-h-[190px] overflow-hidden rounded-[24px] bg-[#161616] sm:rounded-[32px] md:col-span-7 md:min-h-0 md:rounded-[40px]"
          >
            <Image
              src={rightTallImg.src}
              alt={rightTallImg.alt}
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </Link>
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 w-full rounded-t-[40px] bg-[#0C0C0C] px-5 pt-20 pb-28 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 sm:pb-36 md:-mt-14 md:rounded-t-[60px] md:px-12 md:pt-32 md:pb-44"
    >
      <div className="mx-auto max-w-[1440px]">
        <FadeIn y={30}>
          <h2 className="hero-heading text-[clamp(3rem,12vw,160px)] leading-none font-black tracking-tight uppercase">
            Projects
          </h2>
        </FadeIn>

        {/* Sticky Stacking Cards Container */}
        <div
          ref={containerRef}
          className="relative mt-10 flex flex-col gap-12 pb-28 sm:mt-14 sm:gap-16 sm:pb-36"
        >
          {FEATURED_PROJECTS.map((project, index) => (
            <StickyProjectCard
              key={project.slug}
              project={project}
              index={index}
              totalCards={FEATURED_PROJECTS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA]/40 px-7 py-3 text-sm font-medium tracking-wider text-[#D7E2EA] uppercase transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10"
          >
            <span>Explore Full Archive</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
