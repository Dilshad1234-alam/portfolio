import React from "react";
import Link from "next/link";
import { GraduationCap, Globe, MapPin } from "lucide-react";
import {
  ALL_PROJECTS,
  JOURNEY_ITEMS,
  PROFILE,
  SKILLS_MATRIX,
} from "@/data/projects";
import AboutPortraitCard from "@/components/AboutPortraitCard";
import ResumeActions from "@/components/ResumeActions";
import ContactButton from "@/components/ContactButton";
import FadeIn from "@/components/FadeIn";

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
    <div className="w-full bg-[#0C0C0C] text-[#D7E2EA]">
      {/* Biography Hero */}
      <section className="mx-auto max-w-[1440px] border-b border-[#D7E2EA]/15 px-5 pt-16 pb-16 sm:px-8 sm:pt-20 sm:pb-24 md:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FadeIn immediate delay={0} y={24}>
              <p className="text-xs font-medium tracking-[0.22em] text-[#D7E2EA]/55 uppercase">
                Profile · Biography &amp; Timeline
              </p>
              <h1 className="hero-heading mt-2 text-[clamp(3rem,10vw,120px)] leading-[0.92] font-black tracking-tight uppercase">
                About me
              </h1>
            </FadeIn>

            <FadeIn immediate delay={0.12} y={24}>
              <div className="mt-7 space-y-4 text-base leading-relaxed font-light text-[#D7E2EA]/80 sm:text-lg">
                <p>
                  I&apos;m{" "}
                  <strong className="font-semibold text-white">
                    Md Dilshad Alam
                  </strong>{" "}
                  — a full-stack engineer (
                  <strong className="font-semibold text-white">
                    MERN &amp; Next.js
                  </strong>
                  ) from{" "}
                  <strong className="font-semibold text-white">
                    Patna, Bihar
                  </strong>
                  , focused on turning ambitious ideas into fast,
                  conversion-ready products.
                </p>
                <p>
                  A B.Tech CSE graduate from{" "}
                  <strong className="font-semibold text-white">
                    MACET Patna
                  </strong>{" "}
                  (
                  <strong className="font-semibold text-white">
                    7.9/10 CGPA
                  </strong>
                  ) and former Full-Stack Developer Intern at{" "}
                  <strong className="font-semibold text-white">
                    Zystra Technologies
                  </strong>{" "}
                  (Apr–Jul 2026), I build and maintain production platforms for{" "}
                  <strong className="font-semibold text-white">Zinmatt</strong>{" "}
                  and independent founders — including{" "}
                  <strong className="font-semibold text-white">
                    Creators Kit
                  </strong>
                  ,{" "}
                  <strong className="font-semibold text-white">
                    Zinmatt Courses
                  </strong>
                  ,{" "}
                  <strong className="font-semibold text-white">
                    Zinmatt Foundation
                  </strong>
                  , and{" "}
                  <strong className="font-semibold text-white">LensLoom</strong>
                  . From MongoDB Atlas schemas, Google OAuth, and Brevo OTP
                  flows to Razorpay checkouts, custom CMS panels, and
                  Vercel/Hostinger/DNS rollouts, I own the stack end to end.
                </p>
              </div>

              <div className="mt-8">
                <ResumeActions />
              </div>

              <dl className="mt-10 grid grid-cols-1 divide-y divide-[#D7E2EA]/12 border-t border-b border-[#D7E2EA]/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="py-4 sm:pr-4">
                  <dt className="text-xs tracking-wider text-[#D7E2EA]/50 uppercase">
                    Location
                  </dt>
                  <dd className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#D7E2EA]">
                    <MapPin className="h-3.5 w-3.5" />
                    Patna, Bihar
                  </dd>
                </div>
                <div className="py-4 sm:px-4">
                  <dt className="text-xs tracking-wider text-[#D7E2EA]/50 uppercase">
                    Education
                  </dt>
                  <dd className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#D7E2EA]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    B.Tech CSE · 7.9/10
                  </dd>
                </div>
                <div className="py-4 sm:pl-4">
                  <dt className="text-xs tracking-wider text-[#D7E2EA]/50 uppercase">
                    Availability
                  </dt>
                  <dd className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#D7E2EA]">
                    <Globe className="h-3.5 w-3.5" />
                    Worldwide Remote
                  </dd>
                </div>
              </dl>
            </FadeIn>
          </div>

          <FadeIn immediate delay={0.18} y={24} className="no-print lg:col-span-5">
            <AboutPortraitCard />
          </FadeIn>
        </div>
      </section>

      {/* Experience & Education */}
      <section className="mx-auto max-w-[1440px] border-b border-[#D7E2EA]/15 px-5 py-16 sm:px-8 sm:py-24 md:px-12">
        <FadeIn y={24}>
          <p className="text-xs font-medium tracking-[0.22em] text-[#D7E2EA]/55 uppercase">
            Chronology
          </p>
          <h2 className="hero-heading mt-2 text-5xl leading-none font-black uppercase sm:text-6xl">
            Experience &amp; Education
          </h2>
        </FadeIn>

        <div className="mt-10 space-y-4">
          {JOURNEY_ITEMS.map((item) => (
            <div
              key={item.organization}
              className="grid grid-cols-1 gap-5 rounded-[28px] border border-[#D7E2EA]/18 bg-[#121214] p-6 sm:p-8 md:grid-cols-12"
            >
              <div className="md:col-span-4">
                <span className="inline-block rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-xs font-medium tracking-wider text-[#D7E2EA] uppercase">
                  {item.badge}
                </span>
                <p className="mt-3 text-2xl font-bold text-white uppercase sm:text-3xl">
                  {item.period}
                </p>
                <p className="mt-1 text-xs font-light text-[#D7E2EA]/60">
                  {item.location}
                </p>
              </div>

              <div className="md:col-span-8">
                <h3 className="text-xl font-bold text-[#D7E2EA]">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[#BBCCD7]">
                  {item.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed font-light text-[#D7E2EA]/75 sm:text-base">
                  {item.summary}
                </p>
                <ul className="mt-3.5 space-y-1.5 text-sm font-light text-[#D7E2EA]/80">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="text-[#BBCCD7]">—</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Matrix */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 md:px-12">
        <FadeIn y={24}>
          <p className="text-xs font-medium tracking-[0.22em] text-[#D7E2EA]/55 uppercase">
            Capabilities
          </p>
          <h2 className="hero-heading mt-2 text-5xl leading-none font-black uppercase sm:text-6xl">
            Technical Stack
          </h2>
        </FadeIn>

        <div className="mt-10 divide-y divide-[#D7E2EA]/15 border-t border-b border-[#D7E2EA]/15">
          {SKILLS_MATRIX.map((group) => (
            <div
              key={group.code}
              className="grid grid-cols-1 gap-5 py-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <span className="text-xs tracking-wider text-[#D7E2EA]/55 uppercase">
                  {group.code}
                </span>
                <h3 className="mt-1 text-2xl font-bold text-[#D7E2EA] uppercase">
                  {group.category}
                </h3>
                <p className="mt-2 text-sm font-light text-[#D7E2EA]/65">
                  {group.summary}
                </p>
              </div>
              <div className="flex flex-wrap content-start gap-2 lg:col-span-8">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#D7E2EA]/22 bg-[#121214] px-3.5 py-1.5 text-xs font-light text-[#D7E2EA]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Shipped Platforms Index */}
        <div className="mt-14">
          <p className="text-xs font-medium tracking-[0.22em] text-[#D7E2EA]/55 uppercase">
            Shipped Platforms
          </p>
          <div className="mt-4 divide-y divide-[#D7E2EA]/12 border-t border-b border-[#D7E2EA]/12">
            {ALL_PROJECTS.map((project) => (
              <div
                key={project.slug}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline"
              >
                <div className="sm:col-span-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-xl font-bold text-[#D7E2EA] uppercase transition-colors hover:text-white"
                  >
                    {project.plate} · {project.title}
                  </Link>
                  {project.liveLabel && (
                    <p className="text-xs font-light text-[#BBCCD7]">
                      {project.liveLabel}
                    </p>
                  )}
                </div>
                <p className="text-sm font-light text-[#D7E2EA]/75 sm:col-span-8">
                  {project.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="no-print mt-12 flex justify-end">
          <ContactButton href="/contact" label="Contact Me" />
        </div>
      </section>
    </div>
  );
}
