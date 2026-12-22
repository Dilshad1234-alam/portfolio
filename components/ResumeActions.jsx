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
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#8D0004] bg-[#8D0004] px-5 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#F6F1EA] uppercase transition-colors hover:bg-[#B00006]"
      >
        <Printer className="h-3.5 w-3.5" />
        Print / Save PDF
      </button>

      <button
        type="button"
        onClick={handleDownloadText}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E6D8C5]/25 bg-[#0A0505]/70 px-5 py-3 text-[11px] font-medium tracking-[0.2em] text-[#E6D8C5] uppercase transition-colors hover:border-[#8D0004]"
      >
        {downloaded ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-400" />
            Downloaded
          </>
        ) : (
          <>
            <Download className="h-3.5 w-3.5 text-[#8D0004]" />
            Download Resume (.txt)
          </>
        )}
      </button>
    </div>
  );
}
