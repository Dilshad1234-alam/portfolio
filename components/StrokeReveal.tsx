"use client";

import React from "react";
import { motion } from "framer-motion";

export type StrokeVariant = "underline" | "double-underline" | "circle" | "swoosh";

interface StrokeRevealProps {
  children?: React.ReactNode;
  variant?: StrokeVariant;
  color?: string;
  strokeWidth?: number;
  delay?: number;
  duration?: number;
  className?: string;
  svgClassName?: string;
}

const EASING: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function StrokeReveal({
  children,
  variant = "underline",
  color = "#8D0004",
  strokeWidth = 3.2,
  delay = 0.15,
  duration = 0.85,
  className = "",
  svgClassName = "",
}: StrokeRevealProps) {
  const renderSvg = () => {
    if (variant === "circle") {
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 220 96"
          fill="none"
          preserveAspectRatio="none"
          className={
            children
              ? `pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+24px)] overflow-visible ${svgClassName}`
              : `overflow-visible ${svgClassName}`
          }
        >
          <motion.path
            d="M 192 22 C 154 4, 42 5, 16 32 C -6 55, 18 88, 108 90 C 184 92, 224 68, 206 34 C 194 12, 146 9, 102 12"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              pathLength: { duration, delay, ease: EASING },
              opacity: { duration: 0.2, delay },
            }}
          />
        </svg>
      );
    }

    if (variant === "double-underline") {
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 260 28"
          fill="none"
          preserveAspectRatio="none"
          className={
            children
              ? `pointer-events-none absolute -bottom-2.5 left-0 h-4 w-full overflow-visible ${svgClassName}`
              : `overflow-visible ${svgClassName}`
          }
        >
          <motion.path
            d="M 3 13 C 62 6, 178 4, 256 10"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              pathLength: { duration, delay, ease: EASING },
              opacity: { duration: 0.2, delay },
            }}
          />
          <motion.path
            d="M 24 22 C 92 17, 176 16, 238 20"
            stroke={color}
            strokeWidth={Math.max(2, strokeWidth - 0.8)}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.78 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              pathLength: {
                duration: duration * 0.85,
                delay: delay + 0.18,
                ease: EASING,
              },
              opacity: { duration: 0.2, delay: delay + 0.18 },
            }}
          />
        </svg>
      );
    }

    if (variant === "swoosh") {
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 26"
          fill="none"
          preserveAspectRatio="none"
          className={
            children
              ? `pointer-events-none absolute -bottom-2 left-0 h-4 w-full overflow-visible ${svgClassName}`
              : `overflow-visible ${svgClassName}`
          }
        >
          <motion.path
            d="M 4 20 C 44 5, 118 2, 176 14"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              pathLength: { duration, delay, ease: EASING },
              opacity: { duration: 0.2, delay },
            }}
          />
        </svg>
      );
    }

    // Default: expressive single brush underline
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 240 20"
        fill="none"
        preserveAspectRatio="none"
        className={
          children
            ? `pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full overflow-visible ${svgClassName}`
            : `overflow-visible ${svgClassName}`
        }
      >
        <motion.path
          d="M 3 13 C 58 6, 165 4, 237 11"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            pathLength: { duration, delay, ease: EASING },
            opacity: { duration: 0.2, delay },
          }}
        />
      </svg>
    );
  };

  if (!children) {
    return <span className={`inline-block ${className}`}>{renderSvg()}</span>;
  }

  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      {renderSvg()}
    </span>
  );
}
