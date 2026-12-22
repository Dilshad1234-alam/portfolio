"use client";

import React, { useRef } from "react";
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export const EDITORIAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Thin deep-crimson (#8D0004) reading progress line pinned at the top edge.
 */
export function ScrollProgressRule() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[75] h-[2px] origin-left bg-[#8D0004] shadow-[0_0_12px_rgba(141,0,4,0.85)]"
    />
  );
}

/**
 * Masked editorial headline reveal using clip-path + vertical glide.
 */
interface EditorialMaskTextProps {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

export function EditorialMaskText({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: EditorialMaskTextProps) {
  const initialState = {
    y: "100%",
    opacity: 0,
    clipPath: "inset(0% 0% 100% 0%)",
  };
  const visibleState = {
    y: "0%",
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
  };

  return (
    <span className={`block overflow-hidden ${className}`}>
      {immediate ? (
        <motion.span
          className="block will-change-transform"
          initial={initialState}
          animate={visibleState}
          transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      ) : (
        <motion.span
          className="block will-change-transform"
          initial={initialState}
          whileInView={visibleState}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

/**
 * Subtle scroll-linked parallax wrapper for editorial plates and visuals.
 */
interface ParallaxPlateProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

export function ParallaxPlate({
  children,
  offset = 24,
  className = "",
}: ParallaxPlateProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  immediate?: boolean;
  className?: string;
}

export function FadeUp({
  children,
  delay = 0,
  y = 20,
  immediate = false,
  className = "",
}: FadeUpProps) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay, ease: EDITORIAL_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.7, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
