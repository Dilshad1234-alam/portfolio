"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const ROW_ONE_BASE = [
  {
    slug: "creators-kit",
    src: "/projects/creators-kit-1.jpg",
    alt: "Creators Kit studio gear bundles",
  },
  {
    slug: "zinmatt-courses",
    src: "/projects/zinmatt-courses-1.jpg",
    alt: "Zinmatt Courses MERN learning platform",
  },
  {
    slug: "lensloom",
    src: "/projects/lensloom-1.jpg",
    alt: "LensLoom wedding photography storefront",
  },
  {
    slug: "zinmatt-foundation",
    src: "/projects/zinmatt-foundation-1.jpg",
    alt: "Zinmatt Foundation non-profit initiatives",
  },
  {
    slug: "hotel-booking",
    src: "/projects/hotel-booking-1.jpg",
    alt: "Hotel Booking MERN suite reservation platform",
  },
  {
    slug: "the-tasty-zone",
    src: "/projects/cafe-the-cartel-1.jpg",
    alt: "The Tasty Zone Gondia cafe and food ordering website",
  },
];

const ROW_TWO_BASE = [
  {
    slug: "the-tasty-zone",
    src: "/projects/cafe-the-cartel-2.jpg",
    alt: "The Tasty Zone burgers, pizzas, momos, fries and shakes menu",
  },
  {
    slug: "hotel-booking",
    src: "/projects/hotel-booking-2.jpg",
    alt: "Hotel Booking infinity pool and room showcase",
  },
  {
    slug: "zinmatt-foundation",
    src: "/projects/zinmatt-foundation-2.jpg",
    alt: "Zinmatt Foundation donation impact portal",
  },
  {
    slug: "lensloom",
    src: "/projects/lensloom-2.jpg",
    alt: "LensLoom wedding cinema inline video experience",
  },
  {
    slug: "zinmatt-courses",
    src: "/projects/zinmatt-courses-2.jpg",
    alt: "Zinmatt Courses revenue analytics dashboard",
  },
  {
    slug: "creators-kit",
    src: "/projects/creators-kit-3.jpg",
    alt: "Creators Kit desk setup and Razorpay storefront",
  },
];

const ROW_ONE_ITEMS = [...ROW_ONE_BASE, ...ROW_ONE_BASE, ...ROW_ONE_BASE];
const ROW_TWO_ITEMS = [...ROW_TWO_BASE, ...ROW_TWO_BASE, ...ROW_TWO_BASE];

export default function MarqueeSection() {
  const sectionRef = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let rafId = 0;

    const updateOffset = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.offsetTop;
      const nextOffset =
        (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateOffset();
        rafId = 0;
      });
    };

    updateOffset();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Project visual showcase strip"
      className="w-full overflow-x-clip bg-[#0C0C0C] pt-24 pb-10 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: Moves RIGHT on scroll */}
        <div className="flex justify-center">
          <div
            className="flex shrink-0 gap-3"
            style={{
              transform: `translate3d(${offset - 200}px, 0, 0)`,
              willChange: "transform",
            }}
          >
            {ROW_ONE_ITEMS.map((item, idx) => (
              <Link
                key={`r1-${item.slug}-${idx}`}
                href={`/projects/${item.slug}`}
                className="group relative h-[190px] w-[290px] shrink-0 overflow-hidden rounded-2xl bg-[#161616] sm:h-[230px] sm:w-[360px] md:h-[270px] md:w-[420px]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 290px, (max-width: 768px) 360px, 420px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Row 2: Moves LEFT on scroll */}
        <div className="flex justify-center">
          <div
            className="flex shrink-0 gap-3"
            style={{
              transform: `translate3d(${-(offset - 200)}px, 0, 0)`,
              willChange: "transform",
            }}
          >
            {ROW_TWO_ITEMS.map((item, idx) => (
              <Link
                key={`r2-${item.slug}-${idx}`}
                href={`/projects/${item.slug}`}
                className="group relative h-[190px] w-[290px] shrink-0 overflow-hidden rounded-2xl bg-[#161616] sm:h-[230px] sm:w-[360px] md:h-[270px] md:w-[420px]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 290px, (max-width: 768px) 360px, 420px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
