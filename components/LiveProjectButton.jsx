"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function LiveProjectButton({
  href,
  label = "Live Project",
  external = true,
  className = "",
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] px-5 py-2 text-xs font-medium tracking-wider text-[#D7E2EA] uppercase transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-7 sm:py-2.5 sm:text-sm ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4 shrink-0" />
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0" />
    </Link>
  );
}
