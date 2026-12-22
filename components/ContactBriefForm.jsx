"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/projects";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

const SCOPE_OPTIONS = [
  "Full-Stack Platform (Next.js / MERN)",
  "E-Commerce + Razorpay Checkout",
  "Internal CRM / Role-Based Admin CMS",
  "Brevo OTP & Automated Receipts",
  "Shopify Storefront / Editorial Site",
];

const TIMELINE_OPTIONS = [
  "ASAP (2–3 weeks)",
  "1–2 Months",
  "Flexible / Ongoing",
];

const BUDGET_OPTIONS = [
  "₹25k – ₹60k",
  "₹60k – ₹1.5L",
  "₹1.5L+ / Custom",
  "Full-Time Role",
];

export default function ContactBriefForm() {
  const [selectedScopes, setSelectedScopes] = useState([SCOPE_OPTIONS[0]]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const toggleScope = (scope) => {
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.length > 1
          ? prev.filter((item) => item !== scope)
          : prev
        : [...prev, scope]
    );
  };

  const formattedBrief = [
    `Hi Dilshad,`,
    ``,
    `Name: ${name || "Not provided"}`,
    `Email: ${email || "Not provided"}`,
    `Scope: ${selectedScopes.join(", ")}`,
    `Timeline: ${timeline}`,
    `Budget / Engagement: ${budget}`,
    ``,
    `Project Details:`,
    message || "Looking forward to discussing the build.",
  ].join("\n");

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Project Inquiry — ${selectedScopes[0] || "Full-Stack Build"} (${name || "New Inquiry"})`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      window.location.href = mailtoHref;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Left Crisp White Form Card */}
      <div className="rounded-3xl border border-[#1F1C18]/15 bg-white p-7 shadow-[0_20px_50px_-28px_rgba(31,28,24,0.18)] sm:p-9 lg:col-span-7">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
              01 / PROJECT SCOPE
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SCOPE_OPTIONS.map((scope) => {
                const active = selectedScopes.includes(scope);
                return (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => toggleScope(scope)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                      active
                        ? "border-[#8D0004] bg-[#8D0004] text-[#F6F1EA]"
                        : "border-[#1F1C18]/18 bg-[#F6F1EA] text-[#1F1C18]/80 hover:border-[#8D0004] hover:text-[#8D0004]"
                    }`}
                  >
                    {scope}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-[#1F1C18]/12 pt-7 sm:grid-cols-2">
            <div>
              <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
                02 / TIMELINE
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {TIMELINE_OPTIONS.map((opt) => {
                  const active = timeline === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setTimeline(opt)}
                      aria-pressed={active}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                        active
                          ? "border-[#1F1C18] bg-[#1F1C18] font-semibold text-[#F6F1EA]"
                          : "border-[#1F1C18]/18 bg-[#F6F1EA] text-[#1F1C18]/80 hover:border-[#8D0004]"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
                03 / BUDGET OR ROLE
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {BUDGET_OPTIONS.map((opt) => {
                  const active = budget === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setBudget(opt)}
                      aria-pressed={active}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                        active
                          ? "border-[#1F1C18] bg-[#1F1C18] font-semibold text-[#F6F1EA]"
                          : "border-[#1F1C18]/18 bg-[#F6F1EA] text-[#1F1C18]/80 hover:border-[#8D0004]"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-5 border-t border-[#1F1C18]/12 pt-7">
            <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
              04 / YOUR DETAILS
            </p>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="brief-name"
                  className="font-mono-tech block text-[10px] font-semibold tracking-[0.2em] text-[#1F1C18]/65 uppercase"
                >
                  Your Name *
                </label>
                <input
                  id="brief-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav Verma"
                  className="mt-2 w-full rounded-xl border border-[#1F1C18]/18 bg-[#F6F1EA] px-4 py-3 text-sm text-[#1F1C18] placeholder:text-[#1F1C18]/40 focus:border-[#8D0004] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="brief-email"
                  className="font-mono-tech block text-[10px] font-semibold tracking-[0.2em] text-[#1F1C18]/65 uppercase"
                >
                  Email Address *
                </label>
                <input
                  id="brief-email"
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
              <label
                htmlFor="brief-details"
                className="font-mono-tech block text-[10px] font-semibold tracking-[0.2em] text-[#1F1C18]/65 uppercase"
              >
                Project Brief &amp; Goals *
              </label>
              <textarea
                id="brief-details"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your goals, key features (admin CMS, Razorpay checkout, CRM roles), and target launch window..."
                className="mt-2 w-full rounded-xl border border-[#1F1C18]/18 bg-[#F6F1EA] p-4 text-sm leading-relaxed text-[#1F1C18] placeholder:text-[#1F1C18]/40 focus:border-[#8D0004] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#8D0004] px-7 py-3.5 text-[11px] font-bold tracking-[0.22em] text-[#F6F1EA] uppercase shadow-[0_12px_28px_-10px_rgba(141,0,4,0.55)] transition-all hover:bg-[#6E0003]"
            >
              <Send className="h-3.5 w-3.5" />
              Compile Inquiry Brief
            </button>

            <a
              href={mailtoHref}
              className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#1F1C18]/70 uppercase transition-colors hover:text-[#8D0004]"
            >
              Or open mail app →
            </a>
          </div>
        </form>

        <AnimatePresence>
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="mt-8 rounded-2xl border border-[#8D0004]/45 bg-[#EFE7DC] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F1C18]/12 pb-3">
                <span className="font-mono-tech text-[10px] font-semibold tracking-[0.22em] text-[#8D0004] uppercase">
                  INQUIRY COMPILED · READY TO DISPATCH
                </span>
                <span className="font-mono-tech text-[10px] font-semibold text-[#1F1C18]/75">
                  TO: {PROFILE.email}
                </span>
              </div>

              <pre className="font-mono-tech mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#1F1C18]/12 bg-white p-4 text-xs leading-relaxed text-[#1F1C18]/88">
                {formattedBrief}
              </pre>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#8D0004] px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#F6F1EA] uppercase hover:bg-[#6E0003]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Send via Email
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1F1C18]/22 bg-white px-4 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#1F1C18] uppercase hover:border-[#8D0004]"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#8D0004]" />
                      Copy Brief
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right Sand Direct Contact Rail */}
      <aside className="lg:col-span-5">
        <div className="sticky top-28 space-y-6 rounded-3xl border border-[#1F1C18]/15 bg-[#EFE7DC] p-7 sm:p-8">
          <div>
            <p className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8D0004] uppercase">
              DIRECT EMAIL
            </p>
            <p className="font-reel mt-2 text-3xl font-extrabold text-[#1F1C18] sm:text-4xl">
              {PROFILE.email}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#1F1C18]/75">
              Copy my direct email or reach out on GitHub and LinkedIn for rapid
              discussions around freelance builds or full-time roles.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#8D0004] px-5 py-2.5 text-[11px] font-bold tracking-[0.2em] text-[#F6F1EA] uppercase transition-colors hover:bg-[#6E0003]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Email Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1F1C18]/22 bg-white px-4 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#1F1C18] uppercase transition-colors hover:border-[#8D0004] hover:text-[#8D0004]"
              >
                Open Mail
                <ArrowUpRight className="h-3.5 w-3.5 text-[#8D0004]" />
              </a>
            </div>
          </div>

          <div className="divide-y divide-[#1F1C18]/12 border-t border-b border-[#1F1C18]/12">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-4 text-sm font-medium text-[#1F1C18] transition-colors hover:text-[#8D0004]"
            >
              <span className="inline-flex items-center gap-2.5">
                <Github className="h-4 w-4 text-[#8D0004]" />
                GitHub · Dilshad1234-alam
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#1F1C18]/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8D0004]" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-4 text-sm font-medium text-[#1F1C18] transition-colors hover:text-[#8D0004]"
            >
              <span className="inline-flex items-center gap-2.5">
                <Linkedin className="h-4 w-4 text-[#8D0004]" />
                LinkedIn · dilshad-alam
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#1F1C18]/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8D0004]" />
            </a>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div>
              <p className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#1F1C18]/55 uppercase">
                LOCATION
              </p>
              <p className="mt-1 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#1F1C18] uppercase">
                <Globe className="h-3.5 w-3.5 text-[#8D0004]" />
                Patna, India · Worldwide
              </p>
            </div>
            <p className="font-script text-3xl text-[#8D0004]">Dilshad Alam</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
