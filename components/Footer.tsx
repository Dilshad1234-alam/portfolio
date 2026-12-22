import React from "react";
import Link from "next/link";
import { ArrowUpRight, Github, Globe, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/projects";

const NAV_DIRECTORY = [
  { label: "Home", href: "/" },
  { label: "Selected Work", href: "/#work" },
  { label: "Projects Archive (07)", href: "/projects" },
  { label: "About & Timeline", href: "/about" },
  { label: "Contact Brief", href: "/contact" },
] as const;

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#E6D8C5]/12 bg-[#0A0505] text-[#E6D8C5]">
      {/* Subtle crimson edge glow */}
      <div
        aria-hidden="true"
        className="glow-crimson-left pointer-events-none absolute inset-0 opacity-75"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[#E6D8C5]/10 pb-12 md:grid-cols-12">
          {/* Left Identity */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-baseline gap-1.5 text-sm font-semibold tracking-[0.26em] uppercase"
            >
              <span className="text-[#E6D8C5]">DILSHAD</span>
              <span className="text-[#8D0004]">ALAM</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A89F94]">
              Independent Full-Stack Developer crafting fast, scalable MERN &amp;
              Next.js platforms, role-isolated CRMs, and Razorpay commerce
              systems from {PROFILE.location}.
            </p>

            <p className="font-script mt-5 text-4xl text-[#8D0004]">
              Dilshad Alam
            </p>
          </div>

          {/* Center Navigation */}
          <div className="md:col-span-3">
            <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#A89F94]/70 uppercase">
              INDEX
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_DIRECTORY.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#A89F94] transition-colors hover:text-[#E6D8C5]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Direct Channels */}
          <div className="md:col-span-4">
            <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#A89F94]/70 uppercase">
              CHANNELS
            </p>
            <div className="mt-4 divide-y divide-[#E6D8C5]/10 border-t border-b border-[#E6D8C5]/10">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center justify-between py-3 text-sm text-[#E6D8C5] transition-colors hover:text-[#8D0004]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#8D0004]" />
                  {PROFILE.email}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#A89F94] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E6D8C5]" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-3 text-sm text-[#E6D8C5] transition-colors hover:text-[#8D0004]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-[#8D0004]" />
                  github.com/Dilshad1234-alam
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#A89F94] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E6D8C5]" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-3 text-sm text-[#E6D8C5] transition-colors hover:text-[#8D0004]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-[#8D0004]" />
                  linkedin.com/in/dilshad-alam
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#A89F94] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E6D8C5]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="mt-7 flex flex-col items-start justify-between gap-3 text-[11px] tracking-[0.18em] text-[#A89F94]/75 uppercase sm:flex-row sm:items-center">
          <p>© 2026 {PROFILE.fullName} · DILSHADALAM.COM</p>
          <p className="inline-flex items-center gap-2">
            <Globe className="h-3.5 w-3.5 text-[#8D0004]" strokeWidth={1.5} />
            BASED IN INDIA · WORKING WORLDWIDE
          </p>
        </div>
      </div>
    </footer>
  );
}
