"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

const SPRING_CONFIG = {
  stiffness: 120,
  damping: 24,
  mass: 0.8,
};

export default function Magnet({
  children,
  pointerX,
  pointerY,
  maxX = 18,
  maxY = 10,
  maxRotate = 1.2,
  disabled = false,
  className = "",
}) {
  const prefersReducedMotion = useReducedMotion();
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  // Fallback MotionValues when Magnet is used standalone without parent pointer values
  const fallbackX = useMotionValue(0);
  const fallbackY = useMotionValue(0);

  const sourceX = pointerX || fallbackX;
  const sourceY = pointerY || fallbackY;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: coarse)");
    const sync = () => setIsCoarsePointer(mq.matches);
    sync();

    if (mq.addEventListener) {
      mq.addEventListener("change", sync);
      return () => mq.removeEventListener("change", sync);
    }
    mq.addListener(sync);
    return () => mq.removeListener(sync);
  }, []);

  const isDisabled = disabled || Boolean(prefersReducedMotion) || isCoarsePointer;

  const targetX = useTransform(sourceX, [-1, 1], isDisabled ? [0, 0] : [-maxX, maxX]);
  const targetY = useTransform(sourceY, [-1, 1], isDisabled ? [0, 0] : [-maxY, maxY]);
  const targetRotate = useTransform(
    sourceX,
    [-1, 1],
    isDisabled ? [0, 0] : [-maxRotate, maxRotate]
  );

  const springX = useSpring(targetX, SPRING_CONFIG);
  const springY = useSpring(targetY, SPRING_CONFIG);
  const springRotate = useSpring(targetRotate, SPRING_CONFIG);

  const handleStandaloneMove = (event) => {
    if (pointerX || pointerY || isDisabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const normX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
    const normY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
    fallbackX.set(normX);
    fallbackY.set(normY);
  };

  const handleStandaloneLeave = () => {
    if (pointerX || pointerY) return;
    fallbackX.set(0);
    fallbackY.set(0);
  };

  return (
    <motion.div
      onPointerMove={handleStandaloneMove}
      onPointerLeave={handleStandaloneLeave}
      style={
        isDisabled
          ? undefined
          : {
              x: springX,
              y: springY,
              rotate: springRotate,
              willChange: "transform",
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
