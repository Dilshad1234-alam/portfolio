"use client";

import React, { useRef } from "react";
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

export function MotionRoot({ children }) {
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
 * Reliable masked headline reveal that never gets stuck off-screen.
 */
export function EditorialMaskText({
  children,
  delay = 0,
  immediate = false,
  className = "",
}) {
  if (immediate) {
    return (
      <span className={`block overflow-hidden ${className}`}>
        <motion.span
          className="block will-change-transform"
          initial={{ y: 36, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.95, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <motion.span
      className={`block overflow-hidden ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
    >
      <motion.span
        className="block will-change-transform"
        variants={{
          hidden: { y: 34, opacity: 0 },
          visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.9, delay, ease: EDITORIAL_EASE },
          },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/**
 * Subtle scroll-linked parallax wrapper (preserves absolute positioning when passed).
 */
export function ParallaxPlate({ children, offset = 24, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const hasPosition = /\b(absolute|fixed|sticky)\b/.test(className);

  return (
    <div ref={ref} className={`${hasPosition ? "" : "relative"} ${className}`}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export function FadeUp({
  children,
  delay = 0,
  y = 22,
  immediate = false,
  className = "",
}) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
        className={`will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
