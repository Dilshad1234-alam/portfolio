"use client";

import React from "react";
import { MotionConfig } from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export function MotionRoot({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
