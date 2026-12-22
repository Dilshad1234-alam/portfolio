"use client";

import React from "react";
import { motion } from "framer-motion";

const SILKY_EASE = [0.16, 1, 0.3, 1];

export default function Template({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: SILKY_EASE }}
    >
      {children}
    </motion.div>
  );
}
