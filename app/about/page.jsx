import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  JOURNEY_ITEMS,
  PROFILE,
  SKILLS_MATRIX,
} from "@/data/projects";
import ResumeActions from "@/components/ResumeActions";
import { EditorialMaskText, FadeUp } from "@/components/MotionPrimitives";

export const metadata = {
  title: "About & Timeline",
  description:
    "Biography, education (B.Tech CSE MACET Patna 2021–2025, 7.9 CGPA), Zystra Technologies Internship (Apr–Jul 2026), Zinmatt & client engineering work, and skills of Md Dilshad Alam.",
  alternates: {
    canonical: "https://dilshadalam.com/about",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-[#F6F1EA] text-[#1F1C18]">
      {/* DARK ESPRESSO-OBSIDIAN BIOGRAPHY HERO (#120708) */}
      <section className="relative overflow-hidden border-b border-[#E6D8C5]/12 bg-[#120708] pt-28 pb-16 text-[#E6D8C5] sm:pt-36 sm:pb-24">
        <div
          aria-hidden="true"
          className="glow-crimson-edge pointer-events-none absolute inset-0 opacity-80"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeUp immediate>
            <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[#8D0004] uppercase">
              PROFILE · BIOGRAPHY &amp; TIMELINE
            </p>
          </FadeUp>

          <div className="mt-4 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="font-reel text-6xl leading-[0.86] font-extrabold tracking-tight text-[#E6D8C5] uppercase sm:text-8xl lg:text-[96px]">
                <EditorialMaskText immediate delay={0.05}>
                  ENGINEERED IN PATNA,
                </EditorialMaskText>
                <EditorialMaskText immediate delay={0.12}>
                  <span className="text-[#8D0004]">SHIPPED WORLDWIDE.</span>
                </EditorialMaskText>
              </h1>

              <FadeUp immediate delay={0.18}>
                <div className="mt-7 space-y-4 text-base leading-relaxed text-[#A89F94] sm:text-lg">
                  <p>
                    I&apos;m{" "}
                    <strong className="font-semibold text-[#E6D8C5]">
                      {PROFILE.fullName}
                    </strong>{" "}
                    — an Independent{" "}
                    <strong className="font-semibold text-[#E6D8C5]">
                      {PROFILE.role}
                    </strong>{" "}
                    based in {PROFILE.location}. I build fast, scalable web
                    platforms where editorial visual craft meets dependable
                    backend architecture.
                  </p>
                  <p>
                    I graduated with a{" "}
                    <strong className="font-semibold text-[#E6D8C5]">
                      {PROFILE.education.degree}
                    </strong>{" "}
                    from{" "}
                    <strong className="font-semibold text-[#E6D8C5]">
                      {PROFILE.education.institution}
                    </strong>{" "}
                    ({PROFILE.education.period}, CGPA{" "}
                    <strong className="font-semibold text-[#E6D8C5]">
                      {PROFILE.education.cgpa}
                    </strong>
                    ). After serving as a{" "}
                    <strong className="font-semibold text-[#E6D8C5]">
                      Full-Stack Developer Intern at Zystra Technologies
                    </strong>{" "}
                    (April 2026 – July 2026), I have been building and shipping
                    production platforms for{" "}
                    <strong className="font-semibold text-[#E6D8C5]">
                      Zinmatt
                    </strong>{" "}
                    and independent clients — including{" "}
                    <span className="font-mono-tech text-sm text-[#E6D8C5]">
                      creatorskithub.com
                    </span>
                    ,{" "}
                    <span className="font-mono-tech text-sm text-[#E6D8C5]">
                      support.zinmatt.com
                    </span>
                    , and{" "}
                    <span className="font-mono-tech text-sm text-[#E6D8C5]">
                      zinmatt.org
                    </span>
                    .
                  </p>
                </div>
              </FadeUp>

              <FadeUp immediate delay={0.24} className="mt-8">
                <ResumeActions />
              </FadeUp>

              <dl className="mt-10 grid grid-cols-1 divide-y divide-[#E6D8C5]/12 border-t border-b border-[#E6D8C5]/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="py-4 sm:pr-4">
                  <dt className="font-mono-tech text-[10px] tracking-[0.2em] text-[#A89F94] uppercase">
                    LOCATION
                  </dt>
                  <dd className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#E6D8C5]">
                    <MapPin className="h-3.5 w-3.5 text-[#8D0004]" />
                    Patna, Bihar
                  </dd>
                </div>
                <div className="py-4 sm:px-4">
                  <dt className="font-mono-tech text-[10px] tracking-[0.2em] text-[#A89F94] uppercase">
                    EDUCATION
                  </dt>
                  <dd className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#E6D8C5]">
                    <GraduationCap className="h-3.5 w-3.5 text-[#8D0004]" />
                    B.Tech CSE · 7.9/10
                  </dd>
                </div>
                <div className="py-4 sm:pl-4">
                  <dt className="font-mono-tech text-[10px] tracking-[0.2em] text-[#A89F94] uppercase">
                    AVAILABILITY
                  </dt>
                  <dd className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#E6D8C5]">
                    <Globe className="h-3.5 w-3.5 text-[#8D0004]" />
                    Worldwide Remote
                  </dd>
                </div>
              </dl>
            </div>

            <div className="no-print lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#E6D8C5]/14 bg-[#0A0505] p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8D0004]/32 blur-[80px]"
                />
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#E6D8C5]/10 bg-[#0A0505]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[18%] left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#8D0004]/38 blur-[70px]"
                  />
                  <div
                    className="relative h-full w-full"
                    style={{
                      maskImage:
                        "linear-gradient(to bottom, black 80%, transparent 100%)",
                      WebkitMaskImage:
                        "linear-gradient(to bottom, black 80%, transparent 100%)",
                    }}
                  >
                    <Image
                      src="/dil1.png"
                      alt="Md Dilshad Alam"
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover object-top brightness-[0.94] contrast-[1.06] drop-shadow-[0_0_28px_rgba(141,0,4,0.35)]"
                    />
                  </div>
                </div>
                <div className="mt-5 flex items-end justify-between border-t border-[#E6D8C5]/12 pt-4">
                  <div>
                    <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#A89F94] uppercase">
                      INDEPENDENT DEVELOPER
                    </p>
                    <p className="font-script mt-1 text-3xl text-[#8D0004]">
                      Dilshad Alam
                    </p>
                  </div>
                  <span className="font-mono-tech text-[10px] tracking-widest text-[#E6D8C5]/75 uppercase">
                    PATNA · IN
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOFT SAND SKILLS MATRIX BAND (#EFE7DC) */}
      <section className="border-b border-[#1F1C18]/15 bg-[#EFE7DC] py-20 text-[#1F1C18] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeUp>
            <p className="font-mono-tech text-[11px] font-semibold tracking-[0.26em] text-[#8D0004] uppercase">
              CAPABILITIES · SKILLS MATRIX
            </p>
            <h2 className="font-reel mt-2 text-5xl leading-[0.88] font-extrabold tracking-tight text-[#1F1C18] uppercase sm:text-7xl">
              TECHNICAL CRAFT
            </h2>
          </FadeUp>

          <div className="mt-10 divide-y divide-[#1F1C18]/15 border-t border-b border-[#1F1C18]/15">
            {SKILLS_MATRIX.map((group) => (
              <div
                key={group.code}
                className="grid grid-cols-1 gap-5 py-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
                    {group.code}
                  </span>
                  <h3 className="font-reel mt-1 text-3xl font-extrabold text-[#1F1C18] uppercase sm:text-4xl">
                    {group.category}
                  </h3>
                  <p className="mt-2 text-sm text-[#1F1C18]/72">
                    {group.summary}
                  </p>
                </div>

                <div className="flex flex-wrap content-start gap-2 lg:col-span-8">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono-tech rounded-full border border-[#1F1C18]/16 bg-[#F6F1EA] px-3.5 py-1.5 text-xs font-medium text-[#1F1C18]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WARM CREAM CHRONOLOGY & SHIPPED PLATFORMS (#F6F1EA) */}
      <section className="bg-[#F6F1EA] py-20 text-[#1F1C18] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeUp>
            <p className="font-mono-tech text-[11px] font-semibold tracking-[0.26em] text-[#8D0004] uppercase">
              CHRONOLOGY
            </p>
            <h2 className="font-reel mt-2 text-5xl leading-[0.88] font-extrabold tracking-tight text-[#1F1C18] uppercase sm:text-7xl">
              EXPERIENCE &amp; EDUCATION
            </h2>
          </FadeUp>

          <div className="mt-10 space-y-4">
            {JOURNEY_ITEMS.map((item) => (
              <div
                key={item.organization}
                className="grid grid-cols-1 gap-5 rounded-3xl border border-[#1F1C18]/15 bg-white p-6 sm:p-8 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <span className="font-mono-tech rounded-full border border-[#8D0004]/45 bg-[#8D0004]/8 px-3 py-1 text-[10px] font-semibold tracking-[0.22em] text-[#8D0004] uppercase">
                    {item.badge}
                  </span>
                  <p className="font-reel mt-3 text-3xl font-extrabold text-[#1F1C18] uppercase sm:text-4xl">
                    {item.period}
                  </p>
                  <p className="mt-1 text-xs text-[#1F1C18]/60">
                    {item.location}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <h3 className="text-xl font-bold text-[#1F1C18]">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[#8D0004]">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#1F1C18]/78">
                    {item.summary}
                  </p>
                  <ul className="mt-3.5 space-y-1.5 text-sm text-[#1F1C18]/80">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="font-mono-tech text-xs text-[#8D0004]">
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
              KEY PRODUCTION PLATFORMS
            </p>
            <div className="mt-4 divide-y divide-[#1F1C18]/15 border-t border-b border-[#1F1C18]/15">
              {FEATURED_PROJECTS.map((project) => (
                <div
                  key={project.slug}
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline"
                >
                  <div className="sm:col-span-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="font-reel text-2xl font-extrabold text-[#1F1C18] uppercase hover:text-[#8D0004]"
                    >
                      {project.plate} · {project.title}
                    </Link>
                    {project.liveLabel && (
                      <p className="font-mono-tech text-[11px] font-semibold text-[#8D0004]">
                        {project.liveLabel}
                      </p>
                    )}
                  </div>
                  <p className="text-sm text-[#1F1C18]/78 sm:col-span-8">
                    {project.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="no-print mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F1C18]/15 pt-8">
            <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#1F1C18]/80">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#8D0004]"
              >
                <Mail className="h-4 w-4 text-[#8D0004]" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8D0004]"
              >
                <Github className="h-4 w-4 text-[#8D0004]" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8D0004]"
              >
                <Linkedin className="h-4 w-4 text-[#8D0004]" />
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#8D0004] px-7 py-3.5 text-[11px] font-bold tracking-[0.22em] text-[#F6F1EA] uppercase transition-colors hover:bg-[#6E0003]"
            >
              CONTACT ME
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
