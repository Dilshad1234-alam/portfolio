"use client";

import React from "react";
import Image from "next/image";
import ContactButton from "@/components/ContactButton";
import FadeIn from "@/components/FadeIn";

export default function HeroSection() {
  return (
    <section className="relative flex h-screen min-h-[680px] w-full flex-col justify-between overflow-x-clip overflow-y-hidden bg-[#0C0C0C] px-5 pt-24 pb-7 sm:px-8 sm:pt-28 sm:pb-8 md:px-12 md:pt-32 md:pb-10">
      {/* 1. Massive Single-Line Gradient Heading (z-0 behind portrait) */}
      <FadeIn
        immediate
        delay={0.15}
        y={40}
        className="relative z-0 flex w-full justify-center"
      >
        <h1 className="hero-heading whitespace-nowrap text-center text-[11.2vw] leading-none font-black tracking-tight uppercase select-none sm:text-[11.8vw] md:text-[12.2vw] lg:text-[12.4vw]">
          Hi, i&apos;m dilshad
        </h1>
      </FadeIn>

      {/* 2. Static Centered Portrait Layered ON TOP of Heading */}
      <div className="pointer-events-none absolute inset-x-0 top-[54%] z-20 flex -translate-y-1/2 justify-center sm:top-auto sm:bottom-0 sm:translate-y-0">
        <FadeIn immediate delay={0.6} y={30} className="flex justify-center">
          <div className="relative h-[420px] w-[330px] sm:h-[68vh] sm:min-h-[520px] sm:w-[440px] md:h-[72vh] md:min-h-[580px] md:w-[560px] lg:h-[75vh] lg:max-h-[780px] lg:min-h-[620px] lg:w-[660px]">
            {/* Subtle ambient glow behind shoulders */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[48%] left-1/2 -z-10 h-[72%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(187,204,215,0.14)_0%,rgba(118,33,176,0.11)_44%,rgba(12,12,12,0)_74%)] blur-3xl"
            />

            <div
              className="relative h-full w-full"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 72%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 72%, transparent 100%)",
              }}
            >
              <Image
                src="/dil1.png"
                alt="Md Dilshad Alam — Full-Stack Developer"
                fill
                priority
                sizes="(max-width: 640px) 330px, (max-width: 768px) 440px, (max-width: 1024px) 560px, 660px"
                className="object-cover object-top select-none"
              />
            </div>

            {/* Soft bottom dissolve into #0C0C0C */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/75 to-transparent sm:h-36"
            />
          </div>
        </FadeIn>
      </div>

      {/* 3. Bottom Bar at z-30 */}
      <div className="relative z-30 mx-auto mt-auto flex w-full max-w-[1600px] items-end justify-between gap-4">
        <FadeIn immediate delay={0.35} y={20}>
          <p className="max-w-[180px] text-xs leading-snug font-light tracking-wide text-[#D7E2EA] uppercase sm:max-w-[240px] sm:text-sm md:max-w-[280px] md:text-base">
            a full-stack developer driven by crafting fast and scalable web
            platforms
          </p>
        </FadeIn>

        <FadeIn immediate delay={0.5} y={20}>
          <ContactButton href="/contact" label="Contact Me" />
        </FadeIn>
      </div>
    </section>
  );
}
