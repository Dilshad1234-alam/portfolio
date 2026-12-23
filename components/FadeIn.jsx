"use client";

import React from "react";
import { motion } from "framer-motion";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

export default function FadeIn({
  children,
  delay = 0,
  y = 24,
  duration = 0.7,
  immediate = false,
  className = "",
}) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay, ease: SMOOTH_EASE }}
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
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: SMOOTH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
