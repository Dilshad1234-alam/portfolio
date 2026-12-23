"use client";

import React from "react";
import { SERVICES_LIST } from "@/data/projects";
import FadeIn from "@/components/FadeIn";

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative z-0 w-full rounded-t-[40px] bg-[#FFFFFF] px-5 pt-20 pb-28 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:pt-24 sm:pb-36 md:rounded-t-[60px] md:px-12 md:pt-32 md:pb-44"
    >
      <div className="mx-auto max-w-[1440px]">
        <FadeIn y={30}>
          <h2 className="text-[clamp(3rem,12vw,160px)] leading-none font-black tracking-tight text-[#0C0C0C] uppercase">
            Services
          </h2>
        </FadeIn>

        <div className="mt-12 border-t border-[rgba(12,12,12,0.15)] sm:mt-16">
          {SERVICES_LIST.map((service, index) => (
            <FadeIn
              key={service.number}
              delay={index * 0.08}
              y={24}
              className="border-b border-[rgba(12,12,12,0.15)]"
            >
              <div className="grid grid-cols-1 items-baseline gap-4 py-8 sm:py-10 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-2">
                  <span className="text-2xl font-bold tracking-wider text-[#0C0C0C]/45 tabular-nums sm:text-3xl md:text-4xl">
                    {service.number}
                  </span>
                </div>

                <div className="md:col-span-4">
                  <h3 className="text-2xl leading-tight font-bold tracking-tight text-[#0C0C0C] uppercase sm:text-3xl md:text-4xl">
                    {service.title}
                  </h3>
                </div>

                <div className="md:col-span-6">
                  <p className="text-base leading-relaxed font-light text-[#0C0C0C]/75 sm:text-lg md:text-xl">
                    {service.summary}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
