import React from "react";
import Link from "next/link";
import { ArrowUpRight, Github, Globe, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/projects";

const NAV_DIRECTORY = [
  { label: "Home", href: "/" },
  { label: "Selected Projects", href: "/#work" },
  { label: "Services & Stack", href: "/#services" },
  { label: "Projects Archive (06)", href: "/projects" },
  { label: "About & Resume", href: "/about" },
  { label: "Contact Brief", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#1F1C18]/15 bg-[#F6F1EA] text-[#1F1C18]">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-8 sm:px-8 lg:px-10">
        {/* Top Columns on Warm Cream (#F6F1EA) */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#1F1C18]/15 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-baseline gap-1.5 text-sm font-bold tracking-[0.26em] uppercase"
            >
              <span className="text-[#1F1C18]">DILSHAD</span>
              <span className="text-[#8D0004]">ALAM</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#1F1C18]/75">
              Independent Full-Stack Developer (MERN &amp; Next.js) based in{" "}
              {PROFILE.location}. Shipping production storefronts, internal
              CRMs, and automated payment platforms worldwide.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#8D0004]/45 bg-white px-3.5 py-1.5 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#1F1C18] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8D0004]" />
              AVAILABLE FOR 2026 BUILDS &amp; ROLES
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
              NAVIGATION
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_DIRECTORY.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#1F1C18]/78 transition-colors hover:text-[#8D0004]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
              SOCIAL &amp; CONTACT
            </p>
            <div className="mt-4 divide-y divide-[#1F1C18]/12 border-t border-b border-[#1F1C18]/12">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center justify-between py-3 text-sm font-medium text-[#1F1C18] transition-colors hover:text-[#8D0004]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#8D0004]" />
                  {PROFILE.email}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#1F1C18]/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8D0004]" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-3 text-sm font-medium text-[#1F1C18] transition-colors hover:text-[#8D0004]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-[#8D0004]" />
                  github.com/Dilshad1234-alam
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#1F1C18]/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8D0004]" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-3 text-sm font-medium text-[#1F1C18] transition-colors hover:text-[#8D0004]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-[#8D0004]" />
                  linkedin.com/in/dilshad-alam
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#1F1C18]/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8D0004]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Meta Bar */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-[11px] font-medium tracking-[0.2em] text-[#1F1C18]/65 uppercase sm:flex-row sm:items-center">
          <p>© 2026 {PROFILE.fullName} · DILSHADALAM.COM</p>
          <p className="inline-flex items-center gap-2">
            <Globe className="h-3.5 w-3.5 text-[#8D0004]" strokeWidth={1.5} />
            PATNA, BIHAR · WORKING WORLDWIDE
          </p>
        </div>

        {/* Bold Editorial Geometric / Wordmark Emblem Bar */}
        <div className="mt-10 overflow-hidden rounded-3xl bg-[#120708] px-6 py-6 text-[#E6D8C5] sm:px-10 sm:py-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 sm:gap-6">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
                className="h-12 w-12 shrink-0 sm:h-16 sm:w-16 lg:h-20 lg:w-20"
              >
                <rect
                  x="2"
                  y="2"
                  width="60"
                  height="60"
                  rx="16"
                  stroke="#8D0004"
                  strokeWidth="2.5"
                />
                <path
                  d="M20 18H34C42.2843 18 48 23.7157 48 32C48 40.2843 42.2843 46 34 46H20V18Z"
                  stroke="#E6D8C5"
                  strokeWidth="3.5"
                />
                <circle cx="32" cy="32" r="5" fill="#8D0004" />
              </svg>

              <p className="font-reel text-[clamp(3rem,11.5vw,9rem)] leading-[0.82] font-extrabold tracking-[-0.03em] text-[#E6D8C5] uppercase select-none">
                DILSHAD<span className="text-[#8D0004]">.</span>
              </p>
            </div>

            <div className="hidden text-right lg:block">
              <p className="font-mono-tech text-[10px] tracking-[0.26em] text-[#8D0004] uppercase">
                FULL-STACK ENGINEERING
              </p>
              <p className="font-reel mt-1 text-3xl font-bold tracking-wider text-[#E6D8C5]/35 uppercase">
                MERN · NEXT.JS
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
