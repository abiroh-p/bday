"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function TypewriterText({ lines }: { lines: string[] }) {
  const reducedMotion = useReducedMotion();
  const [lineIndex, setLineIndex] = useState(0);
  const [text, setText] = useState("");

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const current = lines[lineIndex] ?? "";
    if (text.length < current.length) {
      const timer = window.setTimeout(() => setText(current.slice(0, text.length + 1)), 58);
      return () => window.clearTimeout(timer);
    }

    if (lineIndex < lines.length - 1) {
      const timer = window.setTimeout(() => {
        setLineIndex((index) => index + 1);
        setText("");
      }, 820);
      return () => window.clearTimeout(timer);
    }
  }, [lineIndex, lines, reducedMotion, text]);

  return (
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-10 text-lg text-lavender sm:text-xl"
      aria-live="polite"
    >
      {reducedMotion ? lines.join(" ") : text}
      {!reducedMotion && <span className="ml-1 animate-pulse text-stargold">|</span>}
    </motion.p>
  );
}
