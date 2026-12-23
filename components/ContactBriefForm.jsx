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

export default function ContactBriefForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const formattedBrief = [
    `Hi Dilshad,`,
    ``,
    `Name: ${name || "Not provided"}`,
    `Email: ${email || "Not provided"}`,
    ``,
    `Message:`,
    message || "Looking forward to connecting.",
  ].join("\n");

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry (${name || "New Message"})`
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
      <div className="rounded-[32px] border border-[#D7E2EA]/20 bg-[#121214] p-7 sm:p-9 lg:col-span-7">
        <form onSubmit={handleSubmit} className="space-y-6">
          <p className="text-xs font-medium tracking-[0.2em] text-[#D7E2EA]/60 uppercase">
            Send a Message
          </p>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="brief-name"
                className="block text-xs font-medium tracking-wider text-[#D7E2EA]/70 uppercase"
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
                className="mt-2 w-full rounded-xl border border-[#D7E2EA]/22 bg-[#0C0C0C] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="brief-email"
                className="block text-xs font-medium tracking-wider text-[#D7E2EA]/70 uppercase"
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
                className="mt-2 w-full rounded-xl border border-[#D7E2EA]/22 bg-[#0C0C0C] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="brief-details"
              className="block text-xs font-medium tracking-wider text-[#D7E2EA]/70 uppercase"
            >
              Message *
            </label>
            <textarea
              id="brief-details"
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project, idea, or role..."
              className="mt-2 w-full rounded-xl border border-[#D7E2EA]/22 bg-[#0C0C0C] p-4 text-sm leading-relaxed text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="submit"
              className="contact-cta-btn inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wider text-white uppercase transition-transform duration-300 hover:scale-[1.03]"
            >
              <Send className="h-4 w-4" />
              <span>Send Message</span>
            </button>

            <a
              href={mailtoHref}
              className="text-xs font-medium tracking-wider text-[#D7E2EA]/75 uppercase transition-colors hover:text-white"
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
              className="mt-8 rounded-2xl border border-[#D7E2EA]/30 bg-[#0C0C0C] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D7E2EA]/12 pb-3">
                <span className="text-xs font-semibold tracking-wider text-[#D7E2EA] uppercase">
                  Message Ready to Send
                </span>
                <span className="text-xs text-[#D7E2EA]/65">
                  To: {PROFILE.email}
                </span>
              </div>

              <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#D7E2EA]/15 bg-[#121214] p-4 font-sans text-xs leading-relaxed text-[#D7E2EA]/85">
                {formattedBrief}
              </pre>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="contact-cta-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Send via Email</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D7E2EA]/25 px-4 py-2.5 text-xs font-medium tracking-wider text-[#D7E2EA] uppercase hover:border-[#D7E2EA]"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <aside className="lg:col-span-5">
        <div className="sticky top-28 space-y-6 rounded-[32px] border border-[#D7E2EA]/20 bg-[#121214] p-7 sm:p-8">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#D7E2EA]/55 uppercase">
              Direct Email
            </p>
            <p className="mt-2 break-all text-2xl font-bold text-[#D7E2EA] sm:text-3xl">
              {PROFILE.email}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed font-light text-[#D7E2EA]/75">
              Copy my direct email or reach out on GitHub and LinkedIn for rapid
              discussions around freelance builds or full-time engineering roles.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#D7E2EA] bg-[#D7E2EA] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#0C0C0C] uppercase transition-opacity hover:opacity-90"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#D7E2EA]/35 px-4 py-2.5 text-xs font-medium tracking-wider text-[#D7E2EA] uppercase transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10"
              >
                <span>Open Mail</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="divide-y divide-[#D7E2EA]/12 border-t border-b border-[#D7E2EA]/12">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-4 text-sm font-medium text-[#D7E2EA] transition-colors hover:text-white"
            >
              <span className="inline-flex items-center gap-2.5">
                <Github className="h-4 w-4" />
                GitHub · Dilshad1234-alam
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#D7E2EA]/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-4 text-sm font-medium text-[#D7E2EA] transition-colors hover:text-white"
            >
              <span className="inline-flex items-center gap-2.5">
                <Linkedin className="h-4 w-4" />
                LinkedIn · dilshad-alam
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#D7E2EA]/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#D7E2EA]/55 uppercase">
              Location
            </p>
            <p className="mt-1 inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#D7E2EA] uppercase">
              <Globe className="h-3.5 w-3.5" />
              Patna, Bihar, India · Working Worldwide
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
