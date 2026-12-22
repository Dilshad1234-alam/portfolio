"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, Search, X } from "lucide-react";
import {
  ALL_PROJECTS,
  PROJECT_FILTERS,
  type ProjectFilterCategory,
} from "@/data/projects";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

export default function ProjectsArchive() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>("All");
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
        project.liveLabel ?? "",
        ...project.stack,
        ...project.filterGroups,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [activeFilter, query]);

  const countForFilter = (category: ProjectFilterCategory) => {
    if (category === "All") return ALL_PROJECTS.length;
    return ALL_PROJECTS.filter((p) => p.filterGroups.includes(category)).length;
  };

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col justify-between gap-5 border-t border-b border-[#E6D8C5]/12 py-5 lg:flex-row lg:items-center">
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
                className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                  isActive
                    ? "border-[#8D0004] text-[#E6D8C5]"
                    : "border-[#E6D8C5]/16 bg-[#120808] text-[#A89F94] hover:border-[#8D0004]/65 hover:text-[#E6D8C5]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="archive-filter-pill"
                    transition={{ type: "spring", stiffness: 370, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#8D0004]"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span
                  className={`font-mono-tech relative z-10 text-[10px] ${
                    isActive ? "text-[#E6D8C5]/85" : "text-[#A89F94]/55"
                  }`}
                >
                  0{countForFilter(category)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#A89F94]/60"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stack, Razorpay, CRM..."
            aria-label="Search projects"
            className="w-full rounded-full border border-[#E6D8C5]/16 bg-[#120808] py-2.5 pr-9 pl-10 text-sm text-[#E6D8C5] placeholder:text-[#A89F94]/50 focus:border-[#8D0004] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#A89F94] hover:text-[#E6D8C5]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between text-[11px] text-[#A89F94]">
        <span className="font-mono-tech tracking-[0.22em] uppercase">
          DISPLAYING 0{filteredProjects.length} OF 0{ALL_PROJECTS.length} WORKS
        </span>
        {(activeFilter !== "All" || query) && (
          <button
            type="button"
            onClick={() => {
              setActiveFilter("All");
              setQuery("");
            }}
            className="font-mono-tech tracking-[0.2em] text-[#8D0004] uppercase hover:underline"
          >
            Reset
          </button>
        )}
      </div>

      {/* Luxury Editorial Rows */}
      <AnimatePresence mode="popLayout">
        {filteredProjects.length > 0 ? (
          <div className="divide-y divide-[#E6D8C5]/12 border-t border-b border-[#E6D8C5]/12">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                className="group relative grid grid-cols-1 gap-6 py-9 transition-all duration-300 hover:bg-gradient-to-r hover:from-[#8D0004]/14 hover:to-transparent sm:px-5 lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-tech text-xs tracking-[0.24em] text-[#8D0004]">
                      {project.plate}
                    </span>
                    <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#A89F94] uppercase">
                      {project.year} · {project.category}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.filterGroups.map((group) => (
                      <span
                        key={group}
                        className="font-mono-tech rounded-full border border-[#E6D8C5]/14 px-2.5 py-0.5 text-[10px] tracking-wider text-[#A89F94] uppercase"
                      >
                        {group}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <h2 className="font-editorial text-3xl font-medium tracking-tight text-[#E6D8C5] uppercase transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl">
                    <Link href={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A89F94]">
                    {project.summary}
                  </p>
                  <p className="font-mono-tech mt-3.5 text-[11px] text-[#E6D8C5]/60">
                    {project.stack.join("  ·  ")}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-4 lg:col-span-3 lg:items-end lg:text-right">
                  <div className="border border-[#E6D8C5]/10 bg-[#120808] px-3.5 py-2.5 text-left lg:w-full">
                    <p className="font-mono-tech text-[9px] tracking-[0.2em] text-[#8D0004] uppercase">
                      {project.plateSpec.eyebrow}
                    </p>
                    <p className="font-mono-tech mt-1 text-[11px] text-[#E6D8C5]/75">
                      {project.plateSpec.status}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-tech inline-flex items-center gap-1 text-xs text-[#A89F94] transition-colors hover:text-[#E6D8C5]"
                      >
                        Live
                        <ExternalLink className="h-3 w-3 text-[#8D0004]" />
                      </a>
                    )}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#8D0004]/65 px-4 py-2 text-[11px] font-medium tracking-[0.18em] text-[#E6D8C5] uppercase transition-colors hover:bg-[#8D0004]"
                    >
                      Case Study
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="border border-[#E6D8C5]/12 bg-[#120808] p-10 text-center"
          >
            <p className="font-editorial text-3xl text-[#E6D8C5] uppercase">
              No matching works.
            </p>
            <p className="mt-2 text-sm text-[#A89F94]">
              Try another keyword or clear your active filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("All");
                setQuery("");
              }}
              className="mt-5 rounded-full border border-[#8D0004] bg-[#8D0004] px-5 py-2.5 text-[11px] font-medium tracking-[0.2em] text-[#E6D8C5] uppercase"
            >
              Show All 07 Works
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
