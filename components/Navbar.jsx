"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export const PRIMARY_NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const ALL_NAV_LINKS = [
  { label: "Home", href: "/" },
  ...PRIMARY_NAV_LINKS,
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hide whichever page is currently open; show all other routes
  const visibleLinks = ALL_NAV_LINKS.filter((item) => item.href !== pathname);
  const isHome = pathname === "/";

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 w-full px-5 py-5 transition-all duration-300 sm:px-8 sm:py-6 md:px-12 ${
          scrolled || !isHome
            ? "border-b border-[#D7E2EA]/12 bg-[#0C0C0C]/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <motion.nav
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Primary Navigation"
          className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4"
        >
          {visibleLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-normal tracking-wider text-[#D7E2EA] uppercase transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              {item.label}
            </Link>
          ))}
        </motion.nav>
      </header>

      {/* Spacer for inner pages so fixed navbar never covers top masthead content */}
      {!isHome && <div aria-hidden="true" className="h-[68px] sm:h-[78px]" />}
    </>
  );
}
