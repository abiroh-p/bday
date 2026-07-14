"use client";

import { useMemo } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function NightSky() {
  const reducedMotion = useReducedMotion();
  const stars = useMemo(
    () =>
      Array.from({ length: reducedMotion ? 45 : 120 }, (_, index) => ({
        id: index,
        left: (index * 47) % 100,
        top: (index * 31) % 100,
        size: 1 + ((index * 13) % 3),
        delay: (index % 12) * 0.32,
      })),
    [reducedMotion],
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-30 overflow-hidden bg-midnight" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_115%,rgba(249,168,212,0.16),transparent_34rem)]" />
      <div className="absolute right-12 top-14 size-28 rounded-full bg-white/90 shadow-[0_0_90px_rgba(255,255,255,0.35)] blur-[1px]" />
      <div className="absolute right-6 top-10 size-32 rounded-full bg-midnight" />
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
    </div>
  );
}
