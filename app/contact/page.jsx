import React from "react";
import ContactBriefForm from "@/components/ContactBriefForm";
import FadeIn from "@/components/FadeIn";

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
    <div className="w-full bg-[#0C0C0C] text-[#D7E2EA]">
      <section className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 sm:pt-20 md:px-12">
        <FadeIn immediate delay={0} y={24}>
          <p className="text-xs font-medium tracking-[0.22em] text-[#D7E2EA]/55 uppercase">
            Inquiry · Let&apos;s Connect
          </p>
          <h1 className="hero-heading mt-2 text-[clamp(3rem,11vw,140px)] leading-none font-black tracking-tight uppercase">
            Contact Me
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed font-light text-[#D7E2EA]/75 sm:text-lg">
            Have a product launch, e-commerce storefront, internal CRM, or
            full-stack role in mind? Compile a quick brief below or copy my
            direct email.
          </p>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 md:px-12">
        <ContactBriefForm />
      </section>
    </div>
  );
}
