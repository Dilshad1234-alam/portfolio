import React from "react";
import type { Metadata } from "next";
import ContactBriefForm from "@/components/ContactBriefForm";
import { EditorialMaskText, FadeUp } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact & Project Inquiry",
  description:
    "Send a project inquiry or contact Md Dilshad Alam directly at dmd68699@gmail.com for scalable MERN & Next.js web platforms.",
  alternates: {
    canonical: "https://dilshadalam.com/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden bg-[#0A0505] pt-28 pb-24 text-[#E6D8C5] sm:pt-36">
      <div
        aria-hidden="true"
        className="glow-crimson-edge pointer-events-none absolute inset-0 opacity-75"
      />

      <section className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeUp immediate>
          <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[#8D0004] uppercase">
            INQUIRY · LET&apos;S CONNECT
          </p>
        </FadeUp>

        <div className="mt-3 max-w-4xl">
          <h1 className="font-editorial text-5xl leading-[0.94] font-normal tracking-tight text-[#E6D8C5] uppercase sm:text-7xl lg:text-8xl">
            <EditorialMaskText immediate delay={0.05}>
              START A
            </EditorialMaskText>
            <EditorialMaskText immediate delay={0.12}>
              <span className="italic">CONVERSATION.</span>
            </EditorialMaskText>
          </h1>

          <FadeUp immediate delay={0.18}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A89F94] sm:text-lg">
              Have a product launch, e-commerce build, internal CRM, or
              engineering role in mind? Compile a quick brief below or copy my
              email directly.
            </p>
          </FadeUp>
        </div>

        <div className="mt-12">
          <ContactBriefForm />
        </div>
      </section>
    </div>
  );
}
