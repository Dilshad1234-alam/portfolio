"use client";

import React, { useState } from "react";
import { Check, Download, Printer } from "lucide-react";
import {
  ALL_PROJECTS,
  JOURNEY_ITEMS,
  PROFILE,
  SKILLS_MATRIX,
} from "@/data/projects";

export default function ResumeActions() {
  const [downloaded, setDownloaded] = useState(false);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleDownloadText = () => {
    const lines = [
      `${PROFILE.fullName.toUpperCase()} — ${PROFILE.role}`,
      `${PROFILE.location} | ${PROFILE.email}`,
      `GitHub: ${PROFILE.github}`,
      `LinkedIn: ${PROFILE.linkedin}`,
      `Website: ${PROFILE.domain}`,
      "",
      "============================================================",
      "EXPERIENCE & EDUCATION",
      "============================================================",
      ...JOURNEY_ITEMS.flatMap((item) => [
        `${item.role} — ${item.organization} (${item.period})`,
        `Location: ${item.location}`,
        item.summary,
        ...item.highlights.map((h) => `  - ${h}`),
        "",
      ]),
      "============================================================",
      "SELECTED PRODUCTION PROJECTS",
      "============================================================",
      ...ALL_PROJECTS.flatMap((p) => [
        `[${p.plate}] ${p.title}${p.liveUrl ? ` (${p.liveUrl})` : ""}`,
        `Stack: ${p.stack.join(", ")}`,
        p.summary,
        "",
      ]),
      "============================================================",
      "TECHNICAL SKILLS",
      "============================================================",
      ...SKILLS_MATRIX.map((s) => `${s.category}: ${s.skills.join(", ")}`),
      "",
    ];

    const blob = new Blob([lines.join("\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Md-Dilshad-Alam-Resume.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <div className="no-print flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handlePrint}
        className="contact-cta-btn inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-transform duration-300 hover:scale-[1.03]"
      >
        <Printer className="h-4 w-4" />
        <span>Print / Save PDF</span>
      </button>

      <button
        type="button"
        onClick={handleDownloadText}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-3 text-xs font-semibold tracking-wider text-[#D7E2EA] uppercase transition-colors hover:bg-[#D7E2EA]/10"
      >
        {downloaded ? (
          <>
            <Check className="h-4 w-4 text-emerald-400" />
            <span>Downloaded</span>
          </>
        ) : (
          <>
            <Download className="h-4 w-4" />
            <span>Download Resume (.txt)</span>
          </>
        )}
      </button>
    </div>
  );
}
