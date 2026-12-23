"use client";

import React from "react";
import Link from "next/link";

export default function ContactButton({
  href = "/contact",
  label = "Contact Me",
  className = "",
}) {
  const isExternal = href.startsWith("mailto:") || href.startsWith("http");

  const sharedClasses = `contact-cta-btn inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold tracking-wider text-white uppercase transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] sm:px-9 sm:py-4 sm:text-base ${className}`;

  if (isExternal) {
    return (
      <a href={href} className={sharedClasses}>
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={sharedClasses}>
      {label}
    </Link>
  );
}
