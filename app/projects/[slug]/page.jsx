import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Globe,
  Mail,
} from "lucide-react";
import {
  ALL_PROJECTS,
  PROFILE,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/data/projects";
import {
  EditorialMaskText,
  FadeUp,
  ParallaxPlate,
} from "@/components/MotionPrimitives";

export async function generateStaticParams() {
  return ALL_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    alternates: {
      canonical: `https://dilshadalam.com/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study | Dilshad Alam`,
      description: project.summary,
      url: `https://dilshadalam.com/projects/${project.slug}`,
      type: "article",
    },
  };
}

const TOC_ITEMS = [
  { id: "overview", num: "01", label: "Overview" },
  { id: "problem", num: "02", label: "Problem" },
  { id: "solution", num: "03", label: "Solution" },
  { id: "architecture", num: "04", label: "Architecture" },
  { id: "outcomes", num: "05", label: "Outcomes" },
  { id: "infra", num: "06", label: "Deployment" },
];

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <div className="bg-[#F6F1EA] text-[#1F1C18]">
      {/* DARK ESPRESSO-OBSIDIAN HEADER (#120708) */}
      <section className="relative overflow-hidden border-b border-[#E6D8C5]/12 bg-[#120708] pt-28 pb-14 text-[#E6D8C5] sm:pt-36 sm:pb-16">
        <div
          aria-hidden="true"
          className="glow-crimson-edge pointer-events-none absolute inset-0 opacity-80"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeUp immediate>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6D8C5]/12 pb-4">
              <div className="flex items-center gap-3">
                <Link
                  href="/projects"
                  className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] text-[#A89F94] uppercase transition-colors hover:text-[#E6D8C5]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-[#8D0004]" />
                  Archive
                </Link>
                <span aria-hidden="true" className="text-[#E6D8C5]/25">
                  /
                </span>
                <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#8D0004] uppercase">
                  PLATE {project.plate}
                </span>
              </div>

              <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A89F94] uppercase">
                {project.category} · {project.year}
              </span>
            </div>
          </FadeUp>

          <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-reel text-6xl leading-[0.86] font-extrabold tracking-tight text-[#E6D8C5] uppercase sm:text-8xl lg:text-[98px]">
                <EditorialMaskText immediate delay={0.05}>
                  {project.title}
                </EditorialMaskText>
              </h1>
              <FadeUp immediate delay={0.14}>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A89F94] sm:text-lg">
                  {project.shortTagline}
                </p>
              </FadeUp>
            </div>

            <FadeUp
              immediate
              delay={0.18}
              className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end"
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#8D0004] px-6 py-3 text-[11px] font-bold tracking-[0.2em] text-[#F6F1EA] uppercase transition-colors hover:bg-[#B00006]"
                >
                  <Globe className="h-3.5 w-3.5" />
                  LIVE PROJECT
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#E6D8C5]/25 px-5 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#E6D8C5] uppercase transition-colors hover:border-[#8D0004]"
              >
                <Mail className="h-3.5 w-3.5 text-[#8D0004]" />
                BUILD SIMILAR
              </Link>
            </FadeUp>
          </div>

          <dl className="mt-10 grid grid-cols-2 divide-y divide-[#E6D8C5]/12 border-t border-[#E6D8C5]/14 pt-2 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {project.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-4 ${idx > 0 ? "sm:pl-5" : ""} ${
                  idx < project.metrics.length - 1 ? "sm:pr-5" : ""
                }`}
              >
                <dt className="font-mono-tech text-[10px] tracking-[0.2em] text-[#A89F94] uppercase">
                  {metric.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#E6D8C5] sm:text-base">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* WARM CREAM EDITORIAL BODY (#F6F1EA) */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Sand Rail */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <nav
                aria-label="Case Study Contents"
                className="rounded-2xl border border-[#1F1C18]/15 bg-white p-6"
              >
                <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
                  CONTENTS
                </p>
                <ul className="mt-3.5 space-y-2">
                  {TOC_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="group flex items-baseline justify-between py-1 text-sm text-[#1F1C18]/78 transition-colors hover:text-[#8D0004]"
                      >
                        <span>{item.label}</span>
                        <span className="font-mono-tech text-[11px] text-[#1F1C18]/40 group-hover:text-[#8D0004]">
                          {item.num}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="rounded-2xl border border-[#1F1C18]/15 bg-[#EFE7DC] p-6">
                <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
                  SPECIFICATIONS
                </p>
                <dl className="mt-4 divide-y divide-[#1F1C18]/12 text-xs">
                  <div className="py-3">
                    <dt className="font-mono-tech text-[10px] tracking-widest text-[#1F1C18]/55 uppercase">
                      Role
                    </dt>
                    <dd className="mt-1 font-semibold text-[#1F1C18]">
                      {project.role}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="font-mono-tech text-[10px] tracking-widest text-[#1F1C18]/55 uppercase">
                      Hosting
                    </dt>
                    <dd className="mt-1 font-semibold text-[#1F1C18]">
                      {project.deployment.hosting}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="font-mono-tech text-[10px] tracking-widest text-[#1F1C18]/55 uppercase">
                      Domain &amp; DNS
                    </dt>
                    <dd className="mt-1 font-semibold text-[#1F1C18]">
                      {project.deployment.dns}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="font-mono-tech text-[10px] tracking-widest text-[#1F1C18]/55 uppercase">
                      Integrations
                    </dt>
                    <dd className="mt-1 font-semibold text-[#1F1C18]">
                      {project.deployment.integrations}
                    </dd>
                  </div>
                </dl>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8D0004] px-4 py-2.5 text-[11px] font-bold tracking-[0.2em] text-[#F6F1EA] uppercase transition-colors hover:bg-[#6E0003]"
                  >
                    Open {project.liveLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1F1C18]/25 bg-white px-4 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#1F1C18] uppercase transition-colors hover:border-[#8D0004] hover:text-[#8D0004]"
                  >
                    View on GitHub
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </aside>

          {/* Main Editorial Narrative */}
          <div className="space-y-14 lg:col-span-8">
            {/* Visual 3-Frame Showcase Gallery */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {project.gallery.map((frame, frameIdx) => (
                  <div
                    key={frame.src}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#1F1C18]/15 bg-[#120708]"
                  >
                    <Image
                      src={frame.src}
                      alt={frame.alt}
                      fill
                      priority={frameIdx === 0}
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0505]/90 via-[#0A0505]/25 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3.5">
                      <p className="font-mono-tech text-[9px] tracking-[0.2em] text-[#E6D8C5]/80 uppercase">
                        0{frameIdx + 1} · {frame.eyebrow}
                      </p>
                      <p className="font-reel mt-0.5 text-lg leading-tight font-bold text-[#F6F1EA] uppercase">
                        {frame.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <ParallaxPlate offset={14}>
              <div className="bg-luxury-grid rounded-3xl border border-[#1F1C18]/15 bg-[#120708] p-6 text-[#E6D8C5] sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6D8C5]/12 pb-3">
                  <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8D0004] uppercase">
                    PLATE {project.plate} · {project.plateSpec.eyebrow}
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-widest text-[#A89F94] uppercase">
                    {project.plateSpec.status}
                  </span>
                </div>

                <div className="mt-5 space-y-2.5 rounded-2xl border border-[#E6D8C5]/12 bg-[#0A0505]/85 p-5">
                  {project.plateSpec.lines.map((line) => (
                    <p
                      key={line}
                      className="font-mono-tech text-xs leading-relaxed text-[#E6D8C5]/90 sm:text-[13px]"
                    >
                      {line}
                    </p>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded-full border border-[#E6D8C5]/18 px-3 py-1 text-[11px] text-[#E6D8C5]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ParallaxPlate>

            <section id="overview" className="scroll-mt-28">
              <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
                01 / OVERVIEW
              </p>
              <h2 className="font-reel mt-2 text-4xl font-extrabold text-[#1F1C18] uppercase sm:text-5xl">
                CONTEXT &amp; SCOPE
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#1F1C18]/82 sm:text-lg">
                {project.overview}
              </p>
            </section>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <section
                id="problem"
                className="scroll-mt-28 rounded-3xl border border-[#1F1C18]/15 bg-white p-6 sm:p-7"
              >
                <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#1F1C18]/55 uppercase">
                  02 / PROBLEM
                </p>
                <h2 className="font-reel mt-2 text-3xl font-extrabold text-[#1F1C18] uppercase">
                  THE BOTTLENECK
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#1F1C18]/78 sm:text-base">
                  {project.challenge}
                </p>
              </section>

              <section
                id="solution"
                className="scroll-mt-28 rounded-3xl border border-[#8D0004]/40 bg-white p-6 sm:p-7"
              >
                <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
                  03 / SOLUTION
                </p>
                <h2 className="font-reel mt-2 text-3xl font-extrabold text-[#1F1C18] uppercase">
                  THE ARCHITECTURE
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#1F1C18]/78 sm:text-base">
                  {project.solution}
                </p>
              </section>
            </div>

            <section id="architecture" className="scroll-mt-28">
              <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
                04 / SYSTEM DESIGN
              </p>
              <h2 className="font-reel mt-2 text-4xl font-extrabold text-[#1F1C18] uppercase sm:text-5xl">
                UNDER THE HOOD
              </h2>

              <div className="mt-6 space-y-4">
                {project.architecture.map((step) => (
                  <div
                    key={step.code}
                    className="grid grid-cols-1 gap-3 rounded-2xl border border-[#1F1C18]/15 bg-white p-5 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-3">
                      <span className="font-mono-tech inline-block rounded-full border border-[#8D0004]/40 bg-[#8D0004]/8 px-3 py-1 text-[10px] font-semibold tracking-widest text-[#8D0004]">
                        {step.code}
                      </span>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="text-lg font-semibold text-[#1F1C18]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#1F1C18]/78">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="outcomes" className="scroll-mt-28">
              <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
                05 / OUTCOMES
              </p>
              <h2 className="font-reel mt-2 text-4xl font-extrabold text-[#1F1C18] uppercase sm:text-5xl">
                SHIPPED RESULTS
              </h2>

              <div className="mt-5 rounded-2xl border-l-4 border-[#8D0004] bg-[#EFE7DC] p-6">
                <p className="font-mono-tech text-[10px] font-semibold tracking-[0.22em] text-[#8D0004] uppercase">
                  KEY IMPACT
                </p>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#1F1C18]/88">
                  {project.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5">
                      <span className="font-mono-tech text-xs text-[#8D0004]">
                        →
                      </span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <ul className="mt-6 divide-y divide-[#1F1C18]/12 border-t border-b border-[#1F1C18]/12">
                {project.highlights.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 py-4 text-sm leading-relaxed text-[#1F1C18]/82"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8D0004]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              id="infra"
              className="scroll-mt-28 rounded-3xl border border-[#1F1C18]/15 bg-white p-6 sm:p-7"
            >
              <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
                06 / DEPLOYMENT &amp; DNS
              </p>
              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-wider text-[#1F1C18]/55 uppercase">
                    Hosting
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#1F1C18]">
                    {project.deployment.hosting}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-wider text-[#1F1C18]/55 uppercase">
                    DNS Layer
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#1F1C18]">
                    {project.deployment.dns}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-wider text-[#1F1C18]/55 uppercase">
                    Services
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#1F1C18]">
                    {project.deployment.integrations}
                  </dd>
                </div>
              </dl>
            </section>
          </div>
        </div>
      </section>

      {/* PREV / NEXT ON SOFT SAND (#EFE7DC) */}
      <section className="border-t border-[#1F1C18]/15 bg-[#EFE7DC]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#1F1C18]/15 px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-10">
          <Link
            href={`/projects/${prev.slug}`}
            className="group py-9 transition-colors sm:pr-8"
          >
            <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#1F1C18]/60 uppercase">
              <ArrowLeft className="h-3.5 w-3.5 text-[#8D0004] transition-transform group-hover:-translate-x-1" />
              Previous Project
            </span>
            <p className="font-reel mt-2 text-3xl font-extrabold text-[#1F1C18] uppercase transition-colors group-hover:text-[#8D0004] sm:text-4xl">
              {prev.plate} · {prev.title}
            </p>
          </Link>

          <Link
            href={`/projects/${next.slug}`}
            className="group py-9 text-left transition-colors sm:pl-8 sm:text-right"
          >
            <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#1F1C18]/60 uppercase sm:justify-end">
              Next Project
              <ArrowRight className="h-3.5 w-3.5 text-[#8D0004] transition-transform group-hover:translate-x-1" />
            </span>
            <p className="font-reel mt-2 text-3xl font-extrabold text-[#1F1C18] uppercase transition-colors group-hover:text-[#8D0004] sm:text-4xl">
              {next.plate} · {next.title}
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
