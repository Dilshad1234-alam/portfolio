import React from "react";
import ContactBriefForm from "@/components/ContactBriefForm";
import { EditorialMaskText, FadeUp } from "@/components/MotionPrimitives";

export const metadata = {
  title: "Contact & Project Inquiry",
  description:
    "Send a project inquiry or contact Md Dilshad Alam directly at dmd68699@gmail.com for scalable MERN & Next.js web platforms.",
  alternates: {
    canonical: "https://dilshadalam.com/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-[#F6F1EA] text-[#1F1C18]">
      {/* Dark Espresso-Obsidian Top Banner (#120708) */}
      <section className="relative overflow-hidden border-b border-[#E6D8C5]/12 bg-[#120708] pt-28 pb-16 text-[#E6D8C5] sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="glow-crimson-edge pointer-events-none absolute inset-0 opacity-80"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeUp immediate>
            <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[#8D0004] uppercase">
              INQUIRY · LET&apos;S GET IN TOUCH
            </p>
          </FadeUp>

          <div className="mt-3 max-w-4xl">
            <h1 className="font-reel text-6xl leading-[0.86] font-extrabold tracking-tight text-[#E6D8C5] uppercase sm:text-8xl lg:text-[104px]">
              <EditorialMaskText immediate delay={0.05}>
                LET&apos;S GET IN TOUCH
              </EditorialMaskText>
            </h1>

            <FadeUp immediate delay={0.18}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A89F94] sm:text-lg">
                Have a product launch, e-commerce build, internal CRM, or
                engineering role in mind? Compile a quick brief below or copy my
                direct email.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Warm Cream Contact Form Body (#F6F1EA) */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <ContactBriefForm />
      </section>
    </div>
  );
}
