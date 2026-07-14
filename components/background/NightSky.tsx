"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useConstellationProgress } from "@/lib/constellation-progress";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Point = {
  left: number;
  top: number;
};

const ICON_STARS: Point[] = [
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

export function NightSky() {
  const reducedMotion = useReducedMotion();
  const progress = useConstellationProgress();
  const [burstIndex, setBurstIndex] = useState<number | null>(null);
  const previousWishCountRef = useRef(progress.openedWishCount);

  useEffect(() => {
    if (progress.openedWishCount === previousWishCountRef.current) {
      return;
    }

    previousWishCountRef.current = progress.openedWishCount;
    setBurstIndex(progress.lastOpenedWishIndex);

    const timer = window.setTimeout(() => {
      setBurstIndex(null);
    }, 900);

    return () => window.clearTimeout(timer);
  }, [progress.lastOpenedWishIndex, progress.openedWishCount]);

  const completion = progress.totalWishes > 0 ? progress.openedWishCount / progress.totalWishes : 0;
  const stars = useMemo(
    () =>
      Array.from({ length: reducedMotion ? 45 : Math.round(90 + completion * 60) }, (_, index) => ({
        id: index,
        left: (index * 47) % 100,
        top: (index * 31) % 100,
        size: 1 + ((index * 13) % 3),
        delay: (index % 12) * 0.32,
      })),
    [completion, reducedMotion],
  );

  const moonScale = 1 + completion * 0.08;
  const moonGlow = 0.28 + completion * 0.22;
  const skyOpacity = 0.14 + completion * 0.28;
  const cloudOpacity = Math.max(0.02, 0.24 - completion * 0.16);
  const iconOpacity = 0.18 + completion * 0.48;
  const activeIconCount = Math.min(Math.max(progress.openedWishCount, 1), ICON_STARS.length);

  return (
    <div className="pointer-events-none fixed inset-0 -z-30 overflow-hidden bg-midnight" aria-hidden>
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_115%,rgba(249,168,212,0.16),transparent_34rem)]"
        style={{ opacity: skyOpacity }}
      />
      <motion.div
        animate={progress.finaleReady ? { scale: [1, 1.05, 1.02], opacity: [moonGlow, moonGlow + 0.14, moonGlow] } : undefined}
        transition={{ duration: 1.8, ease: "easeInOut" }}
        className="absolute right-12 top-14 size-28 rounded-full bg-white/90 shadow-[0_0_90px_rgba(255,255,255,0.35)] blur-[1px]"
        style={{
          opacity: moonGlow,
          transform: `scale(${moonScale})`,
        }}
      />
      <div className="absolute right-6 top-10 size-32 rounded-full bg-midnight" />
      <div
        className="absolute left-[-8%] top-[18%] h-32 w-[42vw] rounded-full bg-white/12 blur-3xl animate-drift"
        style={{ opacity: cloudOpacity }}
      />
      <div
        className="absolute right-[-10%] top-[34%] h-28 w-[36vw] rounded-full bg-white/10 blur-3xl animate-drift"
        style={{ opacity: cloudOpacity * 0.82, animationDelay: "-4s" }}
      />
      <div
        className="absolute left-[20%] top-[58%] h-24 w-[28vw] rounded-full bg-white/8 blur-3xl animate-drift"
        style={{ opacity: cloudOpacity * 0.68, animationDelay: "-8s" }}
      />
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
      {!reducedMotion && (
        <>
          <span className="absolute left-[72%] top-[14%] h-24 w-px -rotate-45 bg-gradient-to-b from-white to-transparent opacity-70 animate-drift" />
          <span className="absolute left-[18%] top-[28%] h-20 w-px -rotate-45 bg-gradient-to-b from-moonblue to-transparent opacity-50 animate-drift" />
        </>
      )}

      <div className="absolute right-5 top-5 z-[5] h-20 w-20 sm:h-24 sm:w-24">
        <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" aria-hidden>
          {ICON_STARS.slice(1, activeIconCount).map((star, index) => {
            const currentIndex = index + 1;
            let nearestIndex = 0;
            let nearestDistance = Number.POSITIVE_INFINITY;

            for (let previousIndex = 0; previousIndex < currentIndex; previousIndex += 1) {
              const candidate = ICON_STARS[previousIndex];
              const distance = Math.hypot(candidate.left - star.left, candidate.top - star.top);
              if (distance < nearestDistance) {
                nearestDistance = distance;
                nearestIndex = previousIndex;
              }
            }

            const line = trimLineToStarEdges(ICON_STARS[nearestIndex], star);

            return (
              <motion.line
                key={`icon-line-${currentIndex}`}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke="rgba(250,204,21,.5)"
                strokeWidth="0.8"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: reducedMotion ? 0 : 0.45, ease: "easeOut" }}
              />
            );
          })}
        </svg>

        {ICON_STARS.map((star, index) => {
          const isActive = index < activeIconCount;
          const isBursting = index === burstIndex;

          return (
            <div
              key={`icon-star-${index}`}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${star.left}%`, top: `${star.top}%` }}
            >
              {isActive && isBursting ? (
                <motion.span
                  className="absolute size-3 rounded-full bg-stargold shadow-[0_0_24px_rgba(250,204,21,0.9)]"
                  initial={{ opacity: 0, scale: 0.2 }}
                  animate={{ opacity: [0, 1, 0.9], scale: [0.2, 1.45, 1] }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                />
              ) : null}

              <span
                className={`block rounded-full transition-all ${
                  isActive
                    ? index === activeIconCount - 1
                      ? "size-2.5 bg-stargold shadow-[0_0_18px_rgba(250,204,21,0.8)]"
                      : "size-1.5 bg-white/80 shadow-[0_0_12px_rgba(255,255,255,0.45)]"
                    : "size-1 bg-white/18"
                }`}
                style={{ opacity: isActive ? iconOpacity : 0.12 }}
              />

              {isBursting && !reducedMotion && (
                <>
                  {Array.from({ length: 6 }, (_, particleIndex) => {
                    const angle = (Math.PI * 2 * particleIndex) / 6;
                    const distance = 4 + (particleIndex % 3) * 2;
                    return (
                      <motion.span
                        key={`icon-particle-${particleIndex}`}
                        className="absolute left-1/2 top-1/2 size-1 rounded-full bg-stargold/90"
                        initial={{ opacity: 0, x: 0, y: 0 }}
                        animate={{
                          opacity: [0, 1, 0],
                          x: Math.cos(angle) * distance,
                          y: Math.sin(angle) * distance,
                        }}
                        transition={{ duration: 0.85, ease: "easeOut" }}
                      />
                    );
                  })}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
