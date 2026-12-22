"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";

interface PortraitAngle {
  id: string;
  label: string;
  sources: readonly string[];
}

const PORTRAIT_ANGLES: readonly PortraitAngle[] = [
  {
    id: "dil1",
    label: "Front",
    sources: ["/dil1.png", "/dil1.jpeg", "/dil1.jpg", "/dil1.webp"],
  },
  {
    id: "dil3",
    label: "Right Profile",
    sources: ["/dil3.png", "/dil3.jpg", "/dil3.jpeg", "/dil3.webp"],
  },
  {
    id: "dil4",
    label: "Left Profile",
    sources: ["/dil4.png", "/dil4.jpg", "/dil4.jpeg", "/dil4.webp"],
  },
  {
    id: "dil5",
    label: "Back View",
    sources: ["/dil5.png", "/dil5.jpg", "/dil5.jpeg", "/dil5.webp"],
  },
];

const TURNTABLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CLICK_COOLDOWN_MS = 180;

export default function InteractivePortrait() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [stepCount, setStepCount] = useState(0);
  const [sourceIndexByAngle, setSourceIndexByAngle] = useState<number[]>([
    0, 0, 0, 0,
  ]);

  const lastClickRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  const handleImageError = useCallback((angleIdx: number) => {
    setSourceIndexByAngle((prev) => {
      const next = [...prev];
      const maxIdx = PORTRAIT_ANGLES[angleIdx].sources.length - 1;
      if (next[angleIdx] < maxIdx) {
        next[angleIdx] += 1;
      }
      return next;
    });
  }, []);

  const handleNextAngle = useCallback(() => {
    const now = Date.now();
    if (now - lastClickRef.current < CLICK_COOLDOWN_MS) return;
    lastClickRef.current = now;

    setActiveIndex((prev) => (prev + 1) % PORTRAIT_ANGLES.length);
    setStepCount((prev) => prev + 1);
  }, []);

  const currentAngle = PORTRAIT_ANGLES[activeIndex];
  const currentSrc = currentAngle.sources[sourceIndexByAngle[activeIndex]];
  const isOpaqueFallback = !currentSrc.endsWith(".png");

  return (
    <div className="relative flex flex-col items-center">
      {/* Ambient deep crimson glow behind the frameless cutout */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[12%] left-1/2 -z-10 h-[66%] w-[56%] -translate-x-1/2 rounded-full bg-[#8D0004]/40 blur-[74px]"
      />

      {/* Frameless clickable turntable stage (no card, no border, no 3D flip) */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleNextAngle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleNextAngle();
          }
        }}
        aria-label={`Rotate portrait of Md Dilshad Alam (currently ${currentAngle.label})`}
        className="relative aspect-[4/3] w-[340px] cursor-pointer select-none focus:outline-none sm:w-[440px] md:w-[550px] lg:w-[640px]"
        style={{
          maskImage:
            "radial-gradient(ellipse 84% 90% at 50% 42%, black 58%, rgba(0, 0, 0, 0.72) 78%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 90% at 50% 42%, black 58%, rgba(0, 0, 0, 0.72) 78%, transparent 100%)",
        }}
      >
        {/* Persistent preloaded layers so every angle is cached and decoded before click */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0"
        >
          {PORTRAIT_ANGLES.map((angle, idx) => (
            <Image
              key={`preload-${angle.id}`}
              src={angle.sources[sourceIndexByAngle[idx]]}
              alt=""
              fill
              priority
              onError={() => handleImageError(idx)}
              sizes="(max-width: 640px) 340px, (max-width: 768px) 440px, (max-width: 1024px) 550px, 640px"
              className="object-contain object-bottom"
            />
          ))}
        </div>

        {/* Synchronized incoming / outgoing turntable cross-glide */}
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={`${currentAngle.id}-${stepCount}`}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { x: 28, scale: 0.97, opacity: 0 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1, transition: { duration: 0.25 } }
                : {
                    x: 0,
                    scale: 1,
                    opacity: 1,
                    transition: { duration: 0.5, ease: TURNTABLE_EASE },
                  }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0.25 } }
                : {
                    x: -28,
                    scale: 0.96,
                    opacity: 0,
                    transition: { duration: 0.45, ease: TURNTABLE_EASE },
                  }
            }
            className="absolute inset-0 will-change-transform"
            style={{
              maskImage:
                "linear-gradient(to bottom, black 74%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 74%, transparent 100%)",
            }}
          >
            <Image
              src={currentSrc}
              alt={`Md Dilshad Alam — ${currentAngle.label}`}
              fill
              priority
              onError={() => handleImageError(activeIndex)}
              sizes="(max-width: 640px) 340px, (max-width: 768px) 440px, (max-width: 1024px) 550px, 640px"
              className={`object-contain object-bottom brightness-[0.94] contrast-[1.06] drop-shadow-[0_0_30px_rgba(141,0,4,0.34)] ${
                isOpaqueFallback ? "mix-blend-lighten" : ""
              }`}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Minimal detached click hint & angle indicators below the bottom fade */}
      <div className="mt-2 flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={handleNextAngle}
          className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 text-[10px] tracking-[0.28em] text-[#A89F94]/65 uppercase transition-colors hover:text-[#E6D8C5] select-none"
        >
          <span>CLICK TO ROTATE</span>
          <RotateCcw className="h-3 w-3 text-[#8D0004]" />
        </button>

        <div aria-hidden="true" className="flex items-center gap-1.5">
          {PORTRAIT_ANGLES.map((angle, idx) => (
            <span
              key={angle.id}
              className={`h-[2px] transition-all duration-300 ${
                idx === activeIndex
                  ? "w-5 bg-[#8D0004]"
                  : "w-2 bg-[#E6D8C5]/20"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
