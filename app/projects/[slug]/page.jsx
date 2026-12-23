import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import {
  ALL_PROJECTS,
  PROFILE,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/data/projects";
import FadeIn from "@/components/FadeIn";
import LiveProjectButton from "@/components/LiveProjectButton";
import ContactButton from "@/components/ContactButton";

export async function generateStaticParams() {
  return ALL_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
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

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <div className="w-full bg-[#0C0C0C] text-[#D7E2EA]">
      {/* Masthead */}
      <section className="mx-auto max-w-[1440px] border-b border-[#D7E2EA]/15 px-5 pt-14 pb-12 sm:px-8 sm:pt-20 md:px-12">
        <FadeIn immediate delay={0} y={20}>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D7E2EA]/12 pb-5">
            <div className="flex items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#D7E2EA]/75 uppercase transition-colors hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Archive</span>
              </Link>
              <span className="text-[#D7E2EA]/30">/</span>
              <span className="text-xs font-semibold tracking-wider text-[#D7E2EA] uppercase">
                {project.plate} · {project.cardCategory || "Client"}
              </span>
            </div>

            <span className="text-xs font-light tracking-wider text-[#D7E2EA]/60 uppercase">
              {project.category} · {project.year}
            </span>
          </div>
        </FadeIn>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <FadeIn immediate delay={0.08} y={30}>
              <h1 className="hero-heading text-[clamp(2.8rem,9vw,120px)] leading-[0.92] font-black tracking-tight uppercase">
                {project.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed font-light text-[#D7E2EA]/80 sm:text-xl">
                {project.shortTagline}
              </p>
            </FadeIn>
          </div>

          <FadeIn
            immediate
            delay={0.16}
            y={20}
            className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end"
          >
            {project.liveUrl && (
              <LiveProjectButton
                href={project.liveUrl}
                label="Live Project"
                external
              />
            )}
            <ContactButton href="/contact" label="Build Similar" />
          </FadeIn>
        </div>

        {/* Metrics Strip */}
        <dl className="mt-10 grid grid-cols-2 divide-y divide-[#D7E2EA]/12 border-t border-[#D7E2EA]/12 pt-4 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {project.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-4 ${idx > 0 ? "sm:pl-6" : ""} ${
                idx < project.metrics.length - 1 ? "sm:pr-6" : ""
              }`}
            >
              <dt className="text-xs font-light tracking-wider text-[#D7E2EA]/55 uppercase">
                {metric.label}
              </dt>
              <dd className="mt-1 text-base font-semibold text-[#D7E2EA] sm:text-lg">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 md:px-12">
        {/* 2-Column Visual Showcase matching Home Card Composition */}
        {project.gallery && project.gallery.length >= 3 && (
          <div className="mb-16 grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="grid grid-cols-2 gap-4 md:col-span-5 md:grid-cols-1 md:grid-rows-2">
              {project.gallery.slice(0, 2).map((frame, i) => (
                <div
                  key={frame.src}
                  className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-[#D7E2EA]/15 bg-[#121214]"
                >
                  <Image
                    src={frame.src}
                    alt={frame.alt}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 768px) 50vw, 40vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="relative min-h-[280px] overflow-hidden rounded-[28px] border border-[#D7E2EA]/15 bg-[#121214] md:col-span-7 md:min-h-full">
              <Image
                src={project.gallery[2].src}
                alt={project.gallery[2].alt}
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Meta Rail */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="rounded-[28px] border border-[#D7E2EA]/20 bg-[#121214] p-6">
                <p className="text-xs font-medium tracking-[0.2em] text-[#D7E2EA]/55 uppercase">
                  Specifications
                </p>
                <dl className="mt-4 divide-y divide-[#D7E2EA]/12 text-sm">
                  <div className="py-3">
                    <dt className="text-xs tracking-wider text-[#D7E2EA]/50 uppercase">
                      Role
                    </dt>
                    <dd className="mt-1 font-medium text-[#D7E2EA]">
                      {project.role}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs tracking-wider text-[#D7E2EA]/50 uppercase">
                      Hosting
                    </dt>
                    <dd className="mt-1 font-medium text-[#D7E2EA]">
                      {project.deployment.hosting}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs tracking-wider text-[#D7E2EA]/50 uppercase">
                      Domain &amp; DNS
                    </dt>
                    <dd className="mt-1 font-medium text-[#D7E2EA]">
                      {project.deployment.dns}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs tracking-wider text-[#D7E2EA]/50 uppercase">
                      Integrations
                    </dt>
                    <dd className="mt-1 font-medium text-[#D7E2EA]">
                      {project.deployment.integrations}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3 py-1 text-xs font-light text-[#D7E2EA]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#D7E2EA] uppercase transition-colors hover:bg-[#D7E2EA]/10"
                  >
                    <span>Open {project.liveLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA]/35 px-4 py-2.5 text-xs font-semibold tracking-wider text-[#D7E2EA] uppercase transition-colors hover:border-[#D7E2EA]"
                  >
                    <span>View GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </aside>

          {/* Right Narrative */}
          <div className="space-y-12 lg:col-span-8">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#D7E2EA]/55 uppercase">
                01 / Overview
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#D7E2EA] uppercase sm:text-4xl">
                Context &amp; Scope
              </h2>
              <p className="mt-4 text-base leading-relaxed font-light text-[#D7E2EA]/80 sm:text-lg">
                {project.overview}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-[28px] border border-[#D7E2EA]/18 bg-[#121214] p-6 sm:p-7">
                <p className="text-xs font-medium tracking-[0.2em] text-[#D7E2EA]/55 uppercase">
                  02 / Problem
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#D7E2EA] uppercase">
                  The Bottleneck
                </h3>
                <p className="mt-3 text-sm leading-relaxed font-light text-[#D7E2EA]/75 sm:text-base">
                  {project.challenge}
                </p>
              </div>

              <div className="rounded-[28px] border border-[#D7E2EA]/35 bg-[#121214] p-6 sm:p-7">
                <p className="text-xs font-medium tracking-[0.2em] text-[#D7E2EA]/75 uppercase">
                  03 / Solution
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#D7E2EA] uppercase">
                  The Architecture
                </h3>
                <p className="mt-3 text-sm leading-relaxed font-light text-[#D7E2EA]/75 sm:text-base">
                  {project.solution}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#D7E2EA]/55 uppercase">
                04 / System Design
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#D7E2EA] uppercase sm:text-4xl">
                Under the Hood
              </h2>
              <div className="mt-6 space-y-4">
                {project.architecture.map((step) => (
                  <div
                    key={step.code}
                    className="grid grid-cols-1 gap-3 rounded-2xl border border-[#D7E2EA]/18 bg-[#121214] p-5 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-3">
                      <span className="inline-block rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-xs font-medium tracking-wider text-[#D7E2EA]">
                        {step.code}
                      </span>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="text-lg font-semibold text-[#D7E2EA]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed font-light text-[#D7E2EA]/75">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#D7E2EA]/55 uppercase">
                05 / Shipped Highlights
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#D7E2EA] uppercase sm:text-4xl">
                Outcomes &amp; Features
              </h2>
              <ul className="mt-5 divide-y divide-[#D7E2EA]/12 border-t border-b border-[#D7E2EA]/12">
                {project.highlights.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 py-4 text-sm leading-relaxed font-light text-[#D7E2EA]/85 sm:text-base"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#BBCCD7]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next Navigation */}
      <section className="border-t border-[#D7E2EA]/15 bg-[#0C0C0C]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[#D7E2EA]/15 px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-8 md:px-12">
          <Link
            href={`/projects/${prev.slug}`}
            className="group py-9 transition-opacity hover:opacity-85 sm:pr-8"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#D7E2EA]/55 uppercase">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              Previous Project
            </span>
            <p className="mt-2 text-2xl font-bold text-[#D7E2EA] uppercase sm:text-3xl">
              {prev.plate} · {prev.title}
            </p>
          </Link>

          <Link
            href={`/projects/${next.slug}`}
            className="group py-9 text-left transition-opacity hover:opacity-85 sm:pl-8 sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#D7E2EA]/55 uppercase sm:justify-end">
              Next Project
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <p className="mt-2 text-2xl font-bold text-[#D7E2EA] uppercase sm:text-3xl">
              {next.plate} · {next.title}
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
