"use client";

import { motion } from "framer-motion";

export function StarFormation({
  active,
  line1,
  line2,
}: {
  active: boolean;
  line1: string;
  line2: string;
}) {
  if (!active) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[75] grid place-items-center bg-midnight px-6 text-center"
      role="dialog"
      aria-label="Final birthday surprise"
    >
      <div className="absolute inset-0">
        {Array.from({ length: 80 }, (_, index) => (
          <span
            key={index}
            className="absolute size-1 rounded-full bg-white animate-twinkle"
            style={{
              left: `${(index * 29) % 100}%`,
              top: `${(index * 61) % 100}%`,
              animationDelay: `${index * 0.04}s`,
            }}
          />
        ))}
      </div>
      <motion.div
        initial={{ scale: 0.88, filter: "blur(20px)" }}
        animate={{ scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative"
      >
        <p className="font-display text-5xl text-white drop-shadow-[0_0_28px_rgba(249,168,212,0.55)] sm:text-7xl">
          {line1}
        </p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-lavender"
        >
          {line2}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-10 text-7xl text-roseglow drop-shadow-[0_0_40px_rgba(249,168,212,0.65)]"
        >
          ♡
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
