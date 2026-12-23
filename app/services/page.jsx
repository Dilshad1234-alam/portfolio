import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ARCHITECTURE_BLUEPRINT,
  LIVE_OUTPUT_STACK,
  SERVICES_LIST,
} from "@/data/projects";
import ContactButton from "@/components/ContactButton";
import FadeIn from "@/components/FadeIn";

export const metadata = {
  title: "Services & Engineering Stack",
  description:
    "Full-Stack Web Apps, E-Commerce & Razorpay Payments, CRM & Admin Dashboards, OAuth/Brevo Auth Automation, and Production Deployment & DNS by Md Dilshad Alam.",
  alternates: {
    canonical: "https://dilshadalam.com/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="w-full bg-[#0C0C0C] text-[#D7E2EA]">
      {/* Dark Masthead */}
      <section className="mx-auto max-w-[1440px] px-5 pt-16 pb-14 sm:px-8 sm:pt-20 md:px-12">
        <FadeIn immediate delay={0} y={24}>
          <p className="text-xs font-medium tracking-[0.22em] text-[#D7E2EA]/55 uppercase">
            Capabilities · 01 — 05
          </p>
          <h1 className="hero-heading mt-2 text-[clamp(3rem,11vw,140px)] leading-none font-black tracking-tight uppercase">
            Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed font-light text-[#D7E2EA]/75 sm:text-lg">
            End-to-end MERN and Next.js engineering — from clean database
            schemas and verified Razorpay checkouts to custom domain rollouts
            built to run reliably in production.
          </p>
        </FadeIn>
      </section>

      {/* High-Contrast White Services Band (All 5 Numbered Rows) */}
      <section className="w-full rounded-[40px] bg-[#FFFFFF] px-5 py-16 text-[#0C0C0C] sm:rounded-[50px] sm:px-8 sm:py-20 md:rounded-[60px] md:px-12 md:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="border-t border-[rgba(12,12,12,0.15)]">
            {SERVICES_LIST.map((service, index) => (
              <FadeIn
                key={service.number}
                delay={index * 0.08}
                y={22}
                className="border-b border-[rgba(12,12,12,0.15)]"
              >
                <div className="grid grid-cols-1 items-baseline gap-4 py-8 sm:py-10 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-2">
                    <span className="text-2xl font-bold tracking-wider text-[#0C0C0C]/45 tabular-nums sm:text-3xl md:text-4xl">
                      {service.number}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <h2 className="text-2xl leading-tight font-bold tracking-tight text-[#0C0C0C] uppercase sm:text-3xl md:text-4xl">
                      {service.title}
                    </h2>
                  </div>

                  <div className="md:col-span-6">
                    <p className="text-base leading-relaxed font-light text-[#0C0C0C]/78 sm:text-lg md:text-xl">
                      {service.summary}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Stack & Architecture Principles */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 md:px-12">
        <FadeIn y={24}>
          <p className="text-xs font-medium tracking-[0.22em] text-[#D7E2EA]/55 uppercase">
            How It Ships
          </p>
          <h2 className="hero-heading mt-2 text-4xl leading-none font-black uppercase sm:text-6xl">
            Stack &amp; Architecture
          </h2>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {LIVE_OUTPUT_STACK.map((layer) => (
            <div
              key={layer.layer}
              className="rounded-[28px] border border-[#D7E2EA]/18 bg-[#121214] p-6 sm:p-7"
            >
              <p className="text-xs font-medium tracking-[0.2em] text-[#D7E2EA]/55 uppercase">
                {layer.layer}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[#D7E2EA] uppercase">
                {layer.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed font-light text-[#D7E2EA]/72">
                {layer.note}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {layer.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3 py-1 text-xs font-light text-[#D7E2EA]/85"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {ARCHITECTURE_BLUEPRINT.map((item) => (
            <div
              key={item.layer}
              className="rounded-[28px] border border-[#D7E2EA]/15 bg-[#121214] p-6 sm:p-7"
            >
              <p className="text-xs font-medium tracking-[0.2em] text-[#D7E2EA]/55 uppercase">
                {item.layer}
              </p>
              <h3 className="mt-2 text-xl font-bold text-[#D7E2EA] uppercase">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed font-light text-[#D7E2EA]/72">
                {item.note}
              </p>
              <ul className="mt-4 space-y-1.5 text-sm font-light text-[#D7E2EA]/82">
                {item.items.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="text-[#BBCCD7]">—</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom CTA to /contact */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[36px] border-2 border-[#D7E2EA]/25 bg-[#121214] p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#D7E2EA]/55 uppercase">
              Start a Project
            </p>
            <p className="hero-heading mt-1 text-3xl font-black uppercase sm:text-4xl">
              Have a platform in mind?
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA]/35 px-6 py-3 text-xs font-semibold tracking-wider text-[#D7E2EA] uppercase transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10"
            >
              <span>View Work</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <ContactButton href="/contact" label="Contact Me" />
          </div>
        </div>
      </section>
    </div>
  );
}
