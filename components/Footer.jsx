"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/projects";
import ContactButton from "@/components/ContactButton";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="w-full border-t border-[#D7E2EA]/15 bg-[#0C0C0C] px-5 py-14 text-[#D7E2EA] sm:px-8 sm:py-16 md:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#D7E2EA]/55 uppercase">
              Let&apos;s Work Together · {PROFILE.location}
            </p>
            <h2 className="hero-heading mt-2 text-4xl leading-none font-black tracking-tight uppercase sm:text-5xl md:text-6xl">
              Get in touch
            </h2>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/25 px-4 py-2 text-sm font-medium text-[#D7E2EA] transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>{PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D7E2EA]/20 px-3.5 py-2 text-xs font-medium tracking-wider text-[#D7E2EA]/80 uppercase transition-colors hover:border-[#D7E2EA] hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <ContactButton href="/contact" label="Contact Me" />

            <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#D7E2EA]/80">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#D7E2EA]/12 pt-6 text-xs font-light tracking-wider text-[#D7E2EA]/55 uppercase sm:flex-row sm:items-center">
          <p>© 2026 {PROFILE.fullName} · Full-Stack Developer</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/about" className="transition-colors hover:text-[#D7E2EA]">
              About
            </Link>
            <Link
              href="/services"
              className="transition-colors hover:text-[#D7E2EA]"
            >
              Services
            </Link>
            <Link
              href="/projects"
              className="transition-colors hover:text-[#D7E2EA]"
            >
              Projects
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-[#D7E2EA]"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
