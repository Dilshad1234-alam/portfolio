import React from "react";
import ProjectsArchive from "@/components/ProjectsArchive";
import ContactButton from "@/components/ContactButton";
import FadeIn from "@/components/FadeIn";

export const metadata = {
  title: "Projects Archive",
  description:
    "Complete archive of production full-stack platforms, EdTech builds, and hospitality storefronts by Md Dilshad Alam — Creators Kit, Zinmatt Courses, LensLoom, Zinmatt Foundation, Hotel Booking, and The Tasty Zone.",
  alternates: {
    canonical: "https://dilshadalam.com/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div className="w-full bg-[#0C0C0C] text-[#D7E2EA]">
      <section className="mx-auto max-w-[1440px] px-5 pt-16 pb-12 sm:px-8 sm:pt-20 md:px-12">
        <FadeIn immediate delay={0} y={24}>
          <p className="text-xs font-medium tracking-[0.22em] text-[#D7E2EA]/55 uppercase">
            Complete Archive · 01 — 06
          </p>
          <h1 className="hero-heading mt-2 text-[clamp(3rem,11vw,140px)] leading-none font-black tracking-tight uppercase">
            Projects
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed font-light text-[#D7E2EA]/75 sm:text-lg">
            Filter by category or search any technology keyword to explore live
            storefronts, MERN course platforms, and full-stack case studies.
          </p>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 md:px-12">
        <ProjectsArchive layoutIdPrefix="projects-page-filter" />

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[36px] border-2 border-[#D7E2EA]/25 bg-[#121214] p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#D7E2EA]/55 uppercase">
              Next Build
            </p>
            <p className="hero-heading mt-1 text-3xl font-black uppercase sm:text-4xl">
              Ready to ship your platform?
            </p>
          </div>
          <ContactButton href="/contact" label="Contact Me" />
        </div>
      </section>
    </div>
  );
}
