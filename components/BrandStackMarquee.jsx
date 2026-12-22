"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BRAND_MARQUEE_ITEMS } from "@/data/projects";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

const PREVIEW_TILES = [
  {
    slug: "creators-kit",
    plate: "01",
    label: "CREATORS KIT",
    domain: "creatorskithub.com",
    tag: "Next.js · Razorpay · Brevo OTP",
    image: "/projects/creators-kit-1.jpg",
  },
  {
    slug: "zinmatt-courses",
    plate: "02",
    label: "ZINMATT COURSES",
    domain: "mahakumbh-courses.zinmatt.com",
    tag: "MERN · Brevo OTP · Bundle Coupons",
    image: "/projects/zinmatt-courses-1.jpg",
  },
  {
    slug: "lensloom",
    plate: "03",
    label: "LENSLOOM",
    domain: "lensloom.in",
    tag: "Next.js · MongoDB · Inline YouTube",
    image: "/projects/lensloom-1.jpg",
  },
  {
    slug: "zinmatt-foundation",
    plate: "04",
    label: "ZINMATT FOUNDATION",
    domain: "zinmatt.org",
    tag: "4-Module CMS · Async Brevo · CSV",
    image: "/projects/zinmatt-foundation-1.jpg",
  },
];

export default function BrandStackMarquee() {
  const repeatedBrands = [...BRAND_MARQUEE_ITEMS, ...BRAND_MARQUEE_ITEMS];

  return (
    <section className="relative overflow-hidden border-b border-[#1F1C18]/15 bg-[#F6F1EA] text-[#1F1C18]">
      {/* Continuous Editorial Marquee on Warm Cream */}
      <div className="marquee-pause border-b border-[#1F1C18]/15 py-5">
        <div className="animate-marquee-slow flex items-center gap-8">
          {repeatedBrands.map((brand, idx) => (
            <div
              key={`${brand}-${idx}`}
              className="flex shrink-0 items-center gap-8"
            >
              <span className="font-reel text-xl font-bold tracking-[0.18em] text-[#1F1C18]/80 uppercase transition-colors hover:text-[#8D0004] sm:text-2xl">
                {brand}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-[#8D0004]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 4 Crisp Ivory/White Visual Preview Plates */}
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
              SHIPPED LIVE DOMAINS · QUICK PLATES
            </p>
            <h2 className="font-reel mt-1 text-3xl font-extrabold tracking-tight text-[#1F1C18] uppercase sm:text-4xl">
              PRODUCTION SNAPSHOTS
            </h2>
          </div>
          <Link
            href="/projects"
            className="font-mono-tech inline-flex items-center gap-1.5 border-b border-[#8D0004] pb-0.5 text-[11px] font-semibold tracking-[0.2em] text-[#1F1C18] uppercase transition-colors hover:text-[#8D0004]"
          >
            ALL 06 PLATES
            <ArrowUpRight className="h-3.5 w-3.5 text-[#8D0004]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PREVIEW_TILES.map((tile, idx) => (
            <motion.div
              key={tile.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: EDITORIAL_EASE,
              }}
              whileHover={{ y: -6 }}
            >
              <Link
                href={`/projects/${tile.slug}`}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#1F1C18]/15 bg-white p-4 shadow-[0_14px_34px_-22px_rgba(31,28,24,0.22)] transition-all duration-300 hover:border-[#8D0004]/70 hover:shadow-[0_20px_40px_-20px_rgba(141,0,4,0.2)]"
              >
                <div>
                  {/* Mini browser chrome + domain photography */}
                  <div className="overflow-hidden rounded-xl border border-[#1F1C18]/12 bg-[#120708]">
                    <div className="flex items-center justify-between border-b border-[#1F1C18]/10 bg-[#F6F1EA] px-2.5 py-1.5">
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#8D0004]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1F1C18]/30" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1F1C18]/15" />
                      </div>
                      <span className="font-mono-tech truncate pl-2 text-[9px] font-medium text-[#1F1C18]/65">
                        {tile.domain}
                      </span>
                    </div>

                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={tile.image}
                        alt={tile.label}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0505]/50 via-transparent to-transparent"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-end justify-between gap-2 pt-1">
                  <div>
                    <p className="font-reel text-xl font-extrabold tracking-wide text-[#1F1C18] uppercase transition-colors group-hover:text-[#8D0004]">
                      <span className="mr-1.5 text-[#8D0004]">{tile.plate}</span>
                      {tile.label}
                    </p>
                    <p className="font-mono-tech mt-0.5 text-[10px] tracking-wider text-[#1F1C18]/60">
                      {tile.tag}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8D0004] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
