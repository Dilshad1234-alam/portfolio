"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/projects";
import { EDITORIAL_EASE, EditorialMaskText } from "@/components/MotionPrimitives";

export default function HomeContactSplit() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState("Full-Stack Web Platform");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [ready, setReady] = useState(false);

  const briefText = [
    `Hi Dilshad,`,
    ``,
    `Name: ${name || "Not provided"}`,
    `Email: ${email || "Not provided"}`,
    `Focus: ${scope}`,
    ``,
    message || "Let's discuss building a project together.",
  ].join("\n");

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Project Inquiry — ${scope} (${name || "Portfolio Lead"})`
  )}&body=${encodeURIComponent(briefText)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setReady(true);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-[#F6F1EA] py-20 text-[#1F1C18] sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 rounded-3xl border border-[#1F1C18]/15 bg-white p-7 shadow-[0_24px_60px_-30px_rgba(31,28,24,0.18)] sm:p-11 lg:grid-cols-12 lg:p-14">
          {/* Left Pitch & Copy Email Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono-tech text-[11px] font-semibold tracking-[0.26em] text-[#8D0004] uppercase">
                START A BUILD · DIRECT LINE
              </p>
              <h2 className="font-reel mt-2 text-5xl leading-[0.88] font-extrabold tracking-tight text-[#1F1C18] uppercase sm:text-7xl">
                <EditorialMaskText>LET&apos;S GET IN TOUCH</EditorialMaskText>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#1F1C18]/75 sm:text-base">
                Need a production Next.js storefront, role-based internal CRM,
                or Razorpay + Brevo checkout deployed cleanly on your domain?
                Drop a quick note or copy my direct inbox.
              </p>
            </div>

            <div className="mt-8 space-y-5 border-t border-[#1F1C18]/15 pt-6">
              <div>
                <p className="font-mono-tech text-[10px] font-semibold tracking-[0.22em] text-[#1F1C18]/55 uppercase">
                  DIRECT EMAIL
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono-tech text-sm font-semibold text-[#1F1C18] transition-colors hover:text-[#8D0004] sm:text-base"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#8D0004]/60 bg-[#8D0004]/8 px-3.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#8D0004] uppercase transition-colors hover:bg-[#8D0004] hover:text-[#F6F1EA]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1F1C18]/20 bg-[#F6F1EA] px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-[#1F1C18] uppercase transition-colors hover:border-[#8D0004] hover:text-[#8D0004]"
                >
                  <Github className="h-3.5 w-3.5 text-[#8D0004]" />
                  GitHub
                  <ArrowUpRight className="h-3 w-3" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1F1C18]/20 bg-[#F6F1EA] px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-[#1F1C18] uppercase transition-colors hover:border-[#8D0004] hover:text-[#8D0004]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#8D0004]" />
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3" />
                </a>

                <Link
                  href="/contact"
                  className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#8D0004] uppercase underline-offset-4 hover:underline"
                >
                  Full Brief Form →
                </Link>
              </div>
            </div>
          </div>

          {/* Right Quick Inquiry Form Column */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="home-name"
                    className="font-mono-tech block text-[10px] font-semibold tracking-[0.22em] text-[#1F1C18]/65 uppercase"
                  >
                    Your Name *
                  </label>
                  <input
                    id="home-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Mehta"
                    className="mt-2 w-full rounded-xl border border-[#1F1C18]/18 bg-[#F6F1EA] px-4 py-3 text-sm text-[#1F1C18] placeholder:text-[#1F1C18]/40 focus:border-[#8D0004] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="home-email"
                    className="font-mono-tech block text-[10px] font-semibold tracking-[0.22em] text-[#1F1C18]/65 uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="home-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-[#1F1C18]/18 bg-[#F6F1EA] px-4 py-3 text-sm text-[#1F1C18] placeholder:text-[#1F1C18]/40 focus:border-[#8D0004] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="font-mono-tech text-[10px] font-semibold tracking-[0.22em] text-[#1F1C18]/65 uppercase">
                  Project Focus
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {[
                    "Full-Stack Web Platform",
                    "E-Commerce + Razorpay",
                    "Internal CRM / CMS",
                    "Full-Time Role",
                  ].map((option) => {
                    const active = scope === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setScope(option)}
                        aria-pressed={active}
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                          active
                            ? "border-[#8D0004] bg-[#8D0004] text-[#F6F1EA]"
                            : "border-[#1F1C18]/18 bg-[#F6F1EA] text-[#1F1C18]/80 hover:border-[#8D0004] hover:text-[#8D0004]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="home-message"
                  className="font-mono-tech block text-[10px] font-semibold tracking-[0.22em] text-[#1F1C18]/65 uppercase"
                >
                  What are we building? *
                </label>
                <textarea
                  id="home-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share timeline, core features, or role details..."
                  className="mt-2 w-full rounded-xl border border-[#1F1C18]/18 bg-[#F6F1EA] p-4 text-sm leading-relaxed text-[#1F1C18] placeholder:text-[#1F1C18]/40 focus:border-[#8D0004] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#8D0004] px-7 py-3.5 text-[11px] font-bold tracking-[0.22em] text-[#F6F1EA] uppercase shadow-[0_12px_28px_-10px_rgba(141,0,4,0.55)] transition-all hover:bg-[#6E0003]"
                >
                  <Send className="h-3.5 w-3.5" />
                  SEND INQUIRY
                </button>

                <a
                  href={mailtoUrl}
                  className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#1F1C18]/70 uppercase hover:text-[#8D0004]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#8D0004]" />
                  Open Email Directly
                </a>
              </div>
            </form>

            <AnimatePresence>
              {ready && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#8D0004]/45 bg-[#EFE7DC] px-5 py-4"
                >
                  <p className="text-xs text-[#1F1C18]">
                    Brief prepared for{" "}
                    <span className="font-mono-tech font-semibold text-[#8D0004]">
                      {PROFILE.email}
                    </span>
                    . Click to open in your mail client.
                  </p>
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#8D0004] px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-[#F6F1EA] uppercase hover:bg-[#6E0003]"
                  >
                    Launch Mail
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
