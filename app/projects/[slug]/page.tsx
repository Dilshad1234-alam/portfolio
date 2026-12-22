import React from "react";
import type { Metadata } from "next";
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

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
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
] as const;

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <div className="relative overflow-hidden bg-[#0A0505] pt-28 text-[#E6D8C5] sm:pt-36">
      <div
        aria-hidden="true"
        className="glow-crimson-edge pointer-events-none absolute inset-0 opacity-75"
      />

      {/* =====================================================================
          HEADER
         ===================================================================== */}
      <section className="relative z-10 border-b border-[#E6D8C5]/12">
        <div className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-16 lg:px-10">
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
                <span aria-hidden="true" className="text-[#E6D8C5]/20">
                  /
                </span>
                <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#8D0004] uppercase">
                  CASE STUDY {project.plate}
                </span>
              </div>

              <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A89F94] uppercase">
                {project.category} · {project.year}
              </span>
            </div>
          </FadeUp>

          <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-editorial text-5xl leading-[0.92] font-normal tracking-tight text-[#E6D8C5] uppercase sm:text-7xl lg:text-8xl">
                <EditorialMaskText immediate delay={0.05}>
                  {project.title}
                </EditorialMaskText>
              </h1>
              <FadeUp immediate delay={0.14}>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A89F94] sm:text-lg">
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
                  className="inline-flex items-center gap-2 rounded-full border border-[#8D0004] bg-[#8D0004] px-6 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#E6D8C5] uppercase transition-all hover:bg-[#B00006] hover:shadow-[0_0_24px_rgba(141,0,4,0.5)]"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Visit Live
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#E6D8C5]/20 px-5 py-3 text-[11px] font-medium tracking-[0.2em] text-[#E6D8C5] uppercase transition-colors hover:border-[#8D0004]"
              >
                <Mail className="h-3.5 w-3.5 text-[#8D0004]" />
                Build Similar
              </Link>
            </FadeUp>
          </div>

          {/* Metrics Strip */}
          <dl className="mt-10 grid grid-cols-2 divide-y divide-[#E6D8C5]/10 border-t border-b border-[#E6D8C5]/12 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {project.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-4 ${idx > 0 ? "sm:pl-5" : ""} ${
                  idx < project.metrics.length - 1 ? "sm:pr-5" : ""
                }`}
              >
                <dt className="font-mono-tech text-[10px] tracking-[0.2em] text-[#A89F94]/70 uppercase">
                  {metric.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#E6D8C5] sm:text-base">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* =====================================================================
          TWO-COLUMN CASE STUDY BODY
         ===================================================================== */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky TOC & Metadata Rail */}
          <aside className="lg:col-span-4">
            <div className="space-y-8 lg:sticky lg:top-28">
              <nav
                aria-label="Case Study Contents"
                className="border-t border-b border-[#E6D8C5]/12 py-5"
              >
                <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8D0004] uppercase">
                  SECTIONS
                </p>
                <ul className="mt-3.5 space-y-2">
                  {TOC_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="group flex items-baseline justify-between py-1 text-sm text-[#A89F94] transition-colors hover:text-[#E6D8C5]"
                      >
                        <span>{item.label}</span>
                        <span className="font-mono-tech text-[11px] text-[#E6D8C5]/35 group-hover:text-[#8D0004]">
                          {item.num}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="border border-[#E6D8C5]/12 bg-[#120808] p-6">
                <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8D0004] uppercase">
                  SPECIFICATIONS
                </p>
                <dl className="mt-4 divide-y divide-[#E6D8C5]/10 text-xs">
                  <div className="py-3">
                    <dt className="font-mono-tech text-[10px] tracking-widest text-[#A89F94]/70 uppercase">
                      Role
                    </dt>
                    <dd className="mt-1 font-medium text-[#E6D8C5]">
                      {project.role}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="font-mono-tech text-[10px] tracking-widest text-[#A89F94]/70 uppercase">
                      Hosting
                    </dt>
                    <dd className="mt-1 font-medium text-[#E6D8C5]">
                      {project.deployment.hosting}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="font-mono-tech text-[10px] tracking-widest text-[#A89F94]/70 uppercase">
                      Domain &amp; DNS
                    </dt>
                    <dd className="mt-1 font-medium text-[#E6D8C5]">
                      {project.deployment.dns}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="font-mono-tech text-[10px] tracking-widest text-[#A89F94]/70 uppercase">
                      Integrations
                    </dt>
                    <dd className="mt-1 font-medium text-[#E6D8C5]">
                      {project.deployment.integrations}
                    </dd>
                  </div>
                </dl>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#8D0004] bg-[#8D0004] px-4 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#E6D8C5] uppercase transition-colors hover:bg-[#B00006]"
                  >
                    Open {project.liveLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E6D8C5]/20 px-4 py-2.5 text-[11px] font-medium tracking-[0.2em] text-[#E6D8C5] uppercase transition-colors hover:border-[#8D0004]"
                  >
                    View on GitHub
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </aside>

          {/* Main Editorial Narrative */}
          <div className="space-y-16 lg:col-span-8">
            {/* Dark Luxury Proof Plate */}
            <ParallaxPlate offset={14}>
              <div className="bg-luxury-grid border border-[#8D0004]/45 bg-[#120808] p-6 shadow-[0_0_48px_-20px_rgba(141,0,4,0.45)] sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6D8C5]/12 pb-3">
                  <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8D0004] uppercase">
                    PLATE {project.plate} · {project.plateSpec.eyebrow}
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-widest text-[#A89F94] uppercase">
                    {project.plateSpec.status}
                  </span>
                </div>

                <div className="mt-5 space-y-2.5 border border-[#E6D8C5]/10 bg-[#0A0505]/85 p-5">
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
                      className="font-mono-tech rounded-full border border-[#E6D8C5]/14 px-3 py-1 text-[11px] text-[#E6D8C5]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ParallaxPlate>

            {/* 01 Overview */}
            <section id="overview" className="scroll-mt-28">
              <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8D0004] uppercase">
                01 / OVERVIEW
              </p>
              <h2 className="font-editorial mt-2 text-3xl text-[#E6D8C5] uppercase sm:text-4xl">
                Context &amp; Scope
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A89F94] sm:text-lg">
                {project.overview}
              </p>
            </section>

            {/* 02 Problem & 03 Solution */}
            <div className="grid grid-cols-1 gap-8 border-t border-b border-[#E6D8C5]/12 py-10 md:grid-cols-2">
              <section id="problem" className="scroll-mt-28">
                <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#A89F94] uppercase">
                  02 / PROBLEM
                </p>
                <h2 className="font-editorial mt-2 text-2xl text-[#E6D8C5] uppercase sm:text-3xl">
                  The Bottleneck
                </h2>
                <p className="mt-3.5 text-sm leading-relaxed text-[#A89F94] sm:text-base">
                  {project.challenge}
                </p>
              </section>

              <section
                id="solution"
                className="scroll-mt-28 md:border-l md:border-[#E6D8C5]/12 md:pl-8"
              >
                <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8D0004] uppercase">
                  03 / SOLUTION
                </p>
                <h2 className="font-editorial mt-2 text-2xl text-[#E6D8C5] uppercase sm:text-3xl">
                  The Architecture
                </h2>
                <p className="mt-3.5 text-sm leading-relaxed text-[#A89F94] sm:text-base">
                  {project.solution}
                </p>
              </section>
            </div>

            {/* 04 Architecture */}
            <section id="architecture" className="scroll-mt-28">
              <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8D0004] uppercase">
                04 / SYSTEM DESIGN
              </p>
              <h2 className="font-editorial mt-2 text-3xl text-[#E6D8C5] uppercase sm:text-4xl">
                Under the Hood
              </h2>

              <div className="mt-6 divide-y divide-[#E6D8C5]/10 border-t border-b border-[#E6D8C5]/10">
                {project.architecture.map((step) => (
                  <div
                    key={step.code}
                    className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-3">
                      <span className="font-mono-tech inline-block rounded-full border border-[#8D0004]/50 bg-[#8D0004]/15 px-3 py-1 text-[10px] tracking-widest text-[#E6D8C5]">
                        {step.code}
                      </span>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="text-lg font-medium text-[#E6D8C5]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A89F94]">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 05 Outcomes */}
            <section id="outcomes" className="scroll-mt-28">
              <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8D0004] uppercase">
                05 / OUTCOMES
              </p>
              <h2 className="font-editorial mt-2 text-3xl text-[#E6D8C5] uppercase sm:text-4xl">
                Shipped Results
              </h2>

              <div className="mt-5 border-l-2 border-[#8D0004] bg-[#130909] p-6">
                <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8D0004] uppercase">
                  KEY IMPACT
                </p>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#E6D8C5]/90">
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

              <ul className="mt-6 divide-y divide-[#E6D8C5]/10 border-t border-b border-[#E6D8C5]/10">
                {project.highlights.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 py-4 text-sm leading-relaxed text-[#A89F94]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8D0004]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 06 Deployment */}
            <section
              id="infra"
              className="scroll-mt-28 border border-[#E6D8C5]/12 bg-[#120808] p-6"
            >
              <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8D0004] uppercase">
                06 / DEPLOYMENT &amp; DNS
              </p>
              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-wider text-[#A89F94]/70 uppercase">
                    Hosting
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#E6D8C5]">
                    {project.deployment.hosting}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-wider text-[#A89F94]/70 uppercase">
                    DNS Layer
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#E6D8C5]">
                    {project.deployment.dns}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-wider text-[#A89F94]/70 uppercase">
                    Services
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#E6D8C5]">
                    {project.deployment.integrations}
                  </dd>
                </div>
              </dl>
            </section>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PREV / NEXT CASE STUDY NAVIGATION
         ===================================================================== */}
      <section className="relative z-10 border-t border-[#E6D8C5]/12 bg-[#0F0707]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#E6D8C5]/12 px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-10">
          <Link
            href={`/projects/${prev.slug}`}
            className="group py-9 transition-colors sm:pr-8"
          >
            <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] tracking-[0.22em] text-[#A89F94] uppercase">
              <ArrowLeft className="h-3.5 w-3.5 text-[#8D0004] transition-transform group-hover:-translate-x-1" />
              Previous Work
            </span>
            <p className="font-editorial mt-2 text-2xl text-[#E6D8C5] uppercase transition-colors group-hover:text-white sm:text-3xl">
              {prev.plate} · {prev.title}
            </p>
          </Link>

          <Link
            href={`/projects/${next.slug}`}
            className="group py-9 text-left transition-colors sm:pl-8 sm:text-right"
          >
            <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] tracking-[0.22em] text-[#A89F94] uppercase sm:justify-end">
              Next Work
              <ArrowRight className="h-3.5 w-3.5 text-[#8D0004] transition-transform group-hover:translate-x-1" />
            </span>
            <p className="font-editorial mt-2 text-2xl text-[#E6D8C5] uppercase transition-colors group-hover:text-white sm:text-3xl">
              {next.plate} · {next.title}
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
