"use client";

import React, { useMemo, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function Character({ char, progress, range }) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block">
      {char}
    </motion.span>
  );
}

export default function AnimatedText({ text, className = "" }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const { words, totalChars } = useMemo(() => {
    const rawWords = text.split(" ");
    let cursor = 0;
    const mapped = rawWords.map((word) => {
      const chars = Array.from(word).map((char) => {
        const index = cursor;
        cursor += 1;
        return { char, index };
      });
      cursor += 1; // account for space between words
      return chars;
    });
    return { words: mapped, totalChars: Math.max(cursor - 1, 1) };
  }, [text]);

  return (
    <p ref={containerRef} className={className}>
      {words.map((wordChars, wordIndex) => (
        <span
          key={wordIndex}
          className="mr-[0.28em] inline-block whitespace-nowrap last:mr-0"
        >
          {wordChars.map(({ char, index }) => {
            const start = index / totalChars;
            const end = Math.min(1, (index + 1) / totalChars);
            return (
              <Character
                key={index}
                char={char}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
        </span>
      ))}
    </p>
  );
}
