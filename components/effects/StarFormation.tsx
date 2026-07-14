"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Point = {
  left: number;
  top: number;
};

const REVEAL_STARS: Point[] = [
  { left: 18, top: 36 },
  { left: 28, top: 22 },
  { left: 36, top: 42 },
  { left: 46, top: 18 },
  { left: 53, top: 34 },
  { left: 62, top: 16 },
  { left: 69, top: 33 },
  { left: 78, top: 20 },
  { left: 84, top: 42 },
  { left: 74, top: 54 },
  { left: 64, top: 66 },
  { left: 54, top: 76 },
  { left: 41, top: 82 },
  { left: 31, top: 74 },
  { left: 21, top: 63 },
  { left: 12, top: 52 },
  { left: 10, top: 40 },
  { left: 19, top: 30 },
  { left: 31, top: 46 },
  { left: 42, top: 58 },
  { left: 52, top: 61 },
  { left: 63, top: 56 },
  { left: 74, top: 45 },
  { left: 82, top: 31 },
  { left: 48, top: 50 },
];

function trimLineToStarEdges(from: Point, to: Point) {
  const dx = to.left - from.left;
  const dy = to.top - from.top;
  const distance = Math.hypot(dx, dy) || 1;
  const ux = dx / distance;
  const uy = dy / distance;
  const radius = 2.4;
  const clamp = Math.min(radius, distance / 2 - 0.1);
  return {
    x1: from.left + ux * clamp,
    y1: from.top + uy * clamp,
    x2: to.left - ux * clamp,
    y2: to.top - uy * clamp,
  };
}

export function StarFormation({
  active,
  line1,
  line2,
}: {
  active: boolean;
  line1: string;
  line2: string;
}) {
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<"awakening" | "weaving" | "reveal" | "hold">("awakening");

  const activeStarCount = phase === "awakening" ? 5 : phase === "weaving" ? 15 : REVEAL_STARS.length;

  const revealCluster = useMemo(
    () =>
      REVEAL_STARS.slice(0, activeStarCount).map((star, index) => {
        let nearestIndex = 0;
        let nearestDistance = Number.POSITIVE_INFINITY;

        for (let previousIndex = 0; previousIndex < index; previousIndex += 1) {
          const candidate = REVEAL_STARS[previousIndex];
          const distance = Math.hypot(candidate.left - star.left, candidate.top - star.top);
          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestIndex = previousIndex;
          }
        }

        return {
          star,
          line: index > 0 ? trimLineToStarEdges(REVEAL_STARS[nearestIndex], star) : null,
        };
      }),
    [activeStarCount],
  );

  useEffect(() => {
    if (!active) {
      return;
    }

    const timers = [
      window.setTimeout(() => setPhase("weaving"), reducedMotion ? 0 : 900),
      window.setTimeout(() => setPhase("reveal"), reducedMotion ? 0 : 3200),
      window.setTimeout(() => setPhase("hold"), reducedMotion ? 0 : 6200),
    ];

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [active, reducedMotion]);

  if (!active) {
    return null;
  }

  return (
    <motion.div
      key="star-formation-reveal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[75] overflow-hidden bg-midnight px-6 text-center"
      role="dialog"
      aria-label="Final birthday surprise"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_115%,rgba(249,168,212,0.12),transparent_36rem)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.08),transparent_28rem)] opacity-60" />

      <div className="absolute inset-0">
        {Array.from({ length: reducedMotion ? 50 : 90 }, (_, index) => (
          <span
            key={`field-${index}`}
            className="absolute size-1 rounded-full bg-white animate-twinkle"
            style={{
              left: `${(index * 29) % 100}%`,
              top: `${(index * 61) % 100}%`,
              animationDelay: `${index * 0.04}s`,
              opacity: 0.35 + ((index * 17) % 5) * 0.1,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.72, filter: "blur(18px)" }}
        animate={{ scale: phase === "awakening" ? 0.78 : phase === "weaving" ? 0.96 : 1.08 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-0 grid place-items-center"
      >
        <div className="relative h-[65vh] w-[82vw] max-w-6xl">
          {phase === "reveal" && !reducedMotion && (
            <motion.span
              className="absolute left-[8%] top-[22%] h-px w-28 bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_28px_rgba(255,255,255,0.9)]"
              initial={{ opacity: 0, x: -20, y: -10 }}
              animate={{ opacity: [0, 1, 0], x: 240, y: 120 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          )}
        </div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center px-6 pb-16 sm:pb-24">
        <AnimatePresence mode="wait">
          {phase !== "reveal" ? (
            <motion.p
              key="constellation-line-1"
              initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(12px)" }}
              transition={{ duration: reducedMotion ? 0 : 0.7 }}
              className="max-w-4xl font-display text-4xl text-white drop-shadow-[0_0_28px_rgba(249,168,212,0.55)] sm:text-6xl"
            >
              {line1}
            </motion.p>
          ) : (
            <motion.div
              key="constellation-line-2"
              initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: reducedMotion ? 0 : 0.8 }}
              className="max-w-4xl"
            >
              <p className="font-display text-4xl text-white drop-shadow-[0_0_28px_rgba(249,168,212,0.55)] sm:text-6xl">
                {line1}
              </p>
              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-lavender sm:text-xl">
                {line2}
              </p>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: [0.5, 1, 0.7], scale: [0.96, 1.05, 1] }}
                transition={{ duration: 2.2, repeat: reducedMotion ? 0 : Infinity, ease: "easeInOut" }}
                className="mt-10 text-6xl text-roseglow drop-shadow-[0_0_40px_rgba(249,168,212,0.65)] sm:text-7xl"
              >
                ♡
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {phase === "reveal" && !reducedMotion && (
        <div className="absolute inset-0">
          {Array.from({ length: 24 }, (_, index) => (
            <motion.span
              key={`burst-${index}`}
              className="absolute left-1/2 top-1/2 size-1 rounded-full bg-stargold"
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.2 }}
              animate={{
                opacity: [0, 1, 0],
                x: Math.cos((Math.PI * 2 * index) / 24) * (70 + (index % 4) * 12),
                y: Math.sin((Math.PI * 2 * index) / 24) * (70 + (index % 4) * 12),
                scale: [0.2, 1.4, 0.8],
              }}
              transition={{ duration: 2.8, ease: "easeOut" }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
