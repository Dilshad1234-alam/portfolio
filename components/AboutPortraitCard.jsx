"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const BORDER_CONIC_GRADIENT =
  "conic-gradient(from 0deg, #18011F, #B600A8, #7621B0, #BE4C00, #B600A8, #18011F)";

const HALO_LINEAR_GRADIENT =
  "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)";

export default function AboutPortraitCard() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="group relative rounded-3xl">
      {/* Soft Outer Ambient Halo on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-[28px] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-55"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.65, 1, 0.72, 1] }
          }
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-full w-full rounded-[28px]"
          style={{ background: HALO_LINEAR_GRADIENT }}
        />
      </div>

      {/* 2px 4-Sided Animated Gradient Border Frame */}
      <div className="relative overflow-hidden rounded-3xl bg-[#D7E2EA]/25 p-[2px]">
        {/* Rotating + Blinking 4-Side Conic Gradient Layer (visible on hover) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    rotate: 360,
                    opacity: [0.65, 1, 0.72, 1],
                  }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    rotate: {
                      duration: 4.5,
                      repeat: Infinity,
                      ease: "linear",
                    },
                    opacity: {
                      duration: 1.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }
            }
            style={{
              background: BORDER_CONIC_GRADIENT,
              willChange: "transform, opacity",
            }}
            className="absolute top-1/2 left-1/2 aspect-square w-[190%] -translate-x-1/2 -translate-y-1/2"
          />
        </div>

        {/* Inner Portrait Card (intact on #110D0E / #0C0C0C) */}
        <div className="relative z-10 overflow-hidden rounded-[22px] bg-[#110D0E] p-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#0C0C0C]">
            <div
              className="relative h-full w-full"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 78%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 78%, transparent 100%)",
              }}
            >
              <Image
                src="/dil1.png"
                alt="Md Dilshad Alam"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[#D7E2EA]/12 pt-4 text-xs tracking-wider text-[#D7E2EA]/75 uppercase">
            <span>Md Dilshad Alam</span>
            <span>MERN · Next.js</span>
          </div>
        </div>
      </div>
    </div>
  );
}
