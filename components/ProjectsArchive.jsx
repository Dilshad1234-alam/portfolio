"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { ALL_PROJECTS, PROJECT_FILTERS } from "@/data/projects";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

function ArchiveCard({ project }) {
  const [imgError, setImgError] = useState(false);
  const thumbSrc = `/projects/${project.slug}-1.jpg`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
      className="group flex h-full flex-col justify-between rounded-2xl border border-[#1F1C18]/15 bg-[#EFE7DC] p-5 shadow-[0_12px_30px_-22px_rgba(31,28,24,0.22)] transition-colors duration-300 hover:border-[#8D0004]/70 hover:bg-white"
    >
      <div>
        {/* Top 16:9 Thumbnail Strip with #120708 Gradient Fallback */}
        <Link
          href={`/projects/${project.slug}`}
          className="relative block aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#1F1C18]/12 bg-gradient-to-br from-[#120708] via-[#240A0C] to-[#0A0505]"
        >
          {!imgError && (
            <Image
              src={thumbSrc}
              alt={`${project.title} preview`}
              fill
              onError={() => setImgError(true)}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120708]/75 via-[#120708]/15 to-transparent"
          />
          <span className="font-mono-tech absolute top-2.5 left-2.5 rounded-full border border-white/15 bg-[#120708]/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.2em] text-[#E6D8C5] backdrop-blur-xs">
            {project.plate} · {project.year}
          </span>
        </Link>

        {/* Meta & External Live Link */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="font-mono-tech truncate text-[10px] font-semibold tracking-[0.2em] text-[#8D0004] uppercase">
            {project.category}
          </span>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech inline-flex shrink-0 items-center gap-1 text-[10px] font-medium text-[#1F1C18]/70 transition-colors hover:text-[#8D0004]"
            >
              <span className="max-w-[130px] truncate">{project.liveLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8D0004]" />
            </a>
          )}
        </div>

        {/* Title & Clamped Summary */}
        <h3 className="font-reel mt-2 text-3xl leading-[0.94] font-extrabold tracking-tight text-[#1F1C18] uppercase transition-colors group-hover:text-[#8D0004]">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#1F1C18]/78">
          {project.summary}
        </p>

        {/* Tech Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="font-mono-tech rounded-full border border-[#1F1C18]/14 bg-[#F6F1EA] px-2.5 py-0.5 text-[10px] font-medium text-[#1F1C18]/85"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="mt-5 flex items-center justify-between border-t border-[#1F1C18]/12 pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.2em] text-[#8D0004] uppercase transition-all group-hover:gap-2.5"
        >
          <span>CASE STUDY</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
        </Link>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live website`}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#1F1C18]/18 bg-[#F6F1EA] text-[#1F1C18] transition-colors hover:border-[#8D0004] hover:bg-[#8D0004] hover:text-[#F6F1EA]"
          >
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function ProjectsArchive({
  showSearch = true,
  layoutIdPrefix = "archive-filter",
}) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [query, setQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return ALL_PROJECTS.filter((project) => {
      const matchesFilter =
        activeFilter === "All" || project.filterGroups.includes(activeFilter);

      if (!matchesFilter) return false;
      if (!normalized) return true;

      const haystack = [
        project.plate,
        project.title,
        project.category,
        project.shortTagline,
        project.summary,
        project.liveLabel || "",
        ...project.stack,
        ...project.filterGroups,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [activeFilter, query]);

  const countForFilter = (category) => {
    if (category === "All") return ALL_PROJECTS.length;
    return ALL_PROJECTS.filter((p) => p.filterGroups.includes(category)).length;
  };

  return (
    <div className="space-y-8">
      {/* Category Filter Tabs + Optional Search */}
      <div className="flex flex-col justify-between gap-4 border-t border-b border-[#1F1C18]/15 py-5 lg:flex-row lg:items-center">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {PROJECT_FILTERS.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                  isActive
                    ? "border-[#8D0004] text-[#F6F1EA]"
                    : "border-[#1F1C18]/18 bg-white text-[#1F1C18]/80 hover:border-[#8D0004] hover:text-[#8D0004]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`${layoutIdPrefix}-pill`}
                    transition={{ type: "spring", stiffness: 370, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#8D0004]"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span
                  className={`font-mono-tech relative z-10 text-[10px] ${
                    isActive ? "text-[#F6F1EA]/85" : "text-[#1F1C18]/45"
                  }`}
                >
                  0{countForFilter(category)}
                </span>
              </button>
            );
          })}
        </div>

        {showSearch && (
          <div className="relative w-full lg:max-w-xs">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#1F1C18]/45"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stack, Razorpay, Cafe..."
              aria-label="Search projects"
              className="w-full rounded-full border border-[#1F1C18]/18 bg-white py-2.5 pr-9 pl-10 text-sm text-[#1F1C18] placeholder:text-[#1F1C18]/40 focus:border-[#8D0004] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#1F1C18]/50 hover:text-[#8D0004]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* 3-Column Editorial Archive Grid */}
      <AnimatePresence mode="popLayout">
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ArchiveCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-3xl border border-[#1F1C18]/15 bg-[#EFE7DC] p-12 text-center"
          >
            <p className="font-reel text-4xl font-extrabold text-[#1F1C18] uppercase">
              NO MATCHING PROJECTS
            </p>
            <p className="mt-2 text-sm text-[#1F1C18]/70">
              Try another keyword or clear your active filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("All");
                setQuery("");
              }}
              className="mt-5 cursor-pointer rounded-full bg-[#8D0004] px-6 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#F6F1EA] uppercase"
            >
              Show All 06 Projects
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
