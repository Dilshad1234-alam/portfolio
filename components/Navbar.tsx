"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

const NAV_LINKS = [
  { label: "WORK", href: "/#work", match: "/projects" },
  { label: "SERVICES", href: "/#services", match: "/#services" },
  { label: "ABOUT", href: "/about", match: "/about" },
  { label: "CONTACT", href: "/contact", match: "/contact" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLinkActive = (match: string) => {
    if (match === "/#services") return false;
    return pathname === match || pathname.startsWith(`${match}/`);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E6D8C5]/10 bg-[#0A0505]/86 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left: DILSHAD (ivory) + ALAM (crimson) */}
        <Link
          href="/"
          className="group inline-flex items-baseline gap-1.5 text-sm font-semibold tracking-[0.26em] uppercase"
          aria-label="Md Dilshad Alam Home"
        >
          <span className="text-[#E6D8C5] transition-opacity group-hover:opacity-90">
            DILSHAD
          </span>
          <span className="text-[#8D0004] transition-colors group-hover:text-[#B00006]">
            ALAM
          </span>
        </Link>

        {/* Center: WORK, SERVICES, ABOUT, CONTACT */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isLinkActive(item.match);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative py-1 text-[11px] font-medium tracking-[0.24em] uppercase transition-colors ${
                  active
                    ? "text-[#E6D8C5]"
                    : "text-[#A89F94] hover:text-[#E6D8C5]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-0.5 left-0 h-px bg-[#8D0004]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Outlined pill CTA LET'S CONNECT ↗ */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full border border-[#8D0004]/65 bg-[#0A0505]/40 px-5 py-2.5 text-[11px] font-medium tracking-[0.2em] text-[#E6D8C5] uppercase backdrop-blur-xs transition-all duration-300 hover:border-[#8D0004] hover:bg-[#8D0004] hover:shadow-[0_0_24px_rgba(141,0,4,0.45)]"
          >
            LET&apos;S CONNECT
            <ArrowUpRight className="h-3.5 w-3.5 text-[#8D0004] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E6D8C5]" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6D8C5]/20 bg-[#0A0505]/80 text-[#E6D8C5] transition-colors hover:border-[#8D0004] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            aria-label="Mobile Navigation"
            className="overflow-hidden border-t border-[#E6D8C5]/10 bg-[#0A0505]/96 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col divide-y divide-[#E6D8C5]/10 px-6 py-4">
              {NAV_LINKS.map((item, idx) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-4 text-xs font-medium tracking-[0.24em] text-[#E6D8C5] uppercase transition-colors hover:text-[#8D0004]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-[10px] text-[#A89F94]/60">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
              <Link
                href="/projects"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-4 text-xs font-medium tracking-[0.24em] text-[#A89F94] uppercase transition-colors hover:text-[#E6D8C5]"
              >
                <span>ALL PROJECTS (07)</span>
                <span className="font-mono-tech text-[10px] text-[#8D0004]">
                  ARCHIVE
                </span>
              </Link>
              <div className="pt-4 pb-2">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#8D0004]/70 bg-[#8D0004]/20 px-5 py-3 text-xs font-medium tracking-[0.2em] text-[#E6D8C5] uppercase transition-colors hover:bg-[#8D0004]"
                >
                  LET&apos;S CONNECT
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
