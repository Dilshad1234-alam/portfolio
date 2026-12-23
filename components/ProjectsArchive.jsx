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
  const thumbSrc = project.gallery?.[0]?.src || null;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
      className="group flex h-full flex-col justify-between rounded-[28px] border border-[#D7E2EA]/20 bg-[#121214] p-5 transition-colors duration-300 hover:border-[#D7E2EA]/60"
    >
      <div>
        <Link
          href={`/projects/${project.slug}`}
          className="relative block aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#18181C] via-[#121216] to-[#0C0C0C]"
        >
          {thumbSrc && !imgError ? (
            <Image
              src={thumbSrc}
              alt={`${project.title} preview`}
              fill
              onError={() => setImgError(true)}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-end p-4">
              <p className="text-[10px] font-medium tracking-[0.22em] text-[#D7E2EA]/45 uppercase">
                {project.plateSpec?.eyebrow || project.category}
              </p>
              <p className="mt-1 truncate text-sm font-semibold text-[#D7E2EA]/85">
                {project.plateSpec?.status || project.title}
              </p>
            </div>
          )}
          <span className="absolute top-3 left-3 rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/80 px-3 py-0.5 text-xs font-medium tracking-wider text-[#D7E2EA] backdrop-blur-xs">
            {project.plate} · {project.cardCategory || "Client"}
          </span>
        </Link>

        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="truncate text-xs font-medium tracking-wider text-[#D7E2EA]/55 uppercase">
            {project.category}
          </span>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#D7E2EA]/75 transition-colors hover:text-white"
            >
              <span className="max-w-[130px] truncate">{project.liveLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
          )}
        </div>

        <h3 className="mt-2 text-2xl leading-tight font-bold tracking-tight text-[#D7E2EA] uppercase transition-colors group-hover:text-white">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed font-light text-[#D7E2EA]/75">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#D7E2EA]/18 bg-[#0C0C0C] px-2.5 py-0.5 text-xs font-light text-[#D7E2EA]/85"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#D7E2EA]/12 pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#D7E2EA] uppercase transition-all group-hover:gap-2.5"
        >
          <span>Case Study</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
        </Link>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live website`}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA] transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/15"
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
      <div className="flex flex-col justify-between gap-4 border-t border-b border-[#D7E2EA]/15 py-5 lg:flex-row lg:items-center">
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
                className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-wider uppercase transition-colors ${
                  isActive
                    ? "border-[#D7E2EA] text-[#0C0C0C]"
                    : "border-[#D7E2EA]/25 bg-transparent text-[#D7E2EA]/80 hover:border-[#D7E2EA] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`${layoutIdPrefix}-pill`}
                    transition={{ type: "spring", stiffness: 370, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#D7E2EA]"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span
                  className={`relative z-10 text-xs ${
                    isActive ? "text-[#0C0C0C]/70" : "text-[#D7E2EA]/50"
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
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#D7E2EA]/45"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stack, Razorpay, Cafe..."
              aria-label="Search projects"
              className="w-full rounded-full border border-[#D7E2EA]/25 bg-[#121214] py-2.5 pr-9 pl-10 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#D7E2EA]/55 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>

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
            className="rounded-3xl border border-[#D7E2EA]/20 bg-[#121214] p-12 text-center"
          >
            <p className="text-3xl font-bold text-[#D7E2EA] uppercase">
              No matching projects
            </p>
            <p className="mt-2 text-sm font-light text-[#D7E2EA]/70">
              Try another keyword or clear your active filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("All");
                setQuery("");
              }}
              className="mt-5 cursor-pointer rounded-full border-2 border-[#D7E2EA] px-6 py-2 text-xs font-semibold tracking-wider text-[#D7E2EA] uppercase hover:bg-[#D7E2EA]/10"
            >
              Show All 06 Projects
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
