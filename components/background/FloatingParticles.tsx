"use client";

import { useMemo } from "react";
import { useConstellationProgress } from "@/lib/constellation-progress";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function FloatingParticles() {
  const reducedMotion = useReducedMotion();
  const progress = useConstellationProgress();
  const particleCount = reducedMotion ? 8 : Math.round(24 + progress.openedWishCount * 1.2);
  const particles = useMemo(
    () =>
      Array.from({ length: particleCount }, (_, index) => ({
        id: index,
        left: (index * 23) % 100,
        top: (index * 41) % 100,
        delay: index * 0.18,
      })),
    [particleCount],
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden>
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="absolute size-1.5 rounded-full bg-roseglow/70 shadow-[0_0_18px_rgba(249,168,212,0.75)] animate-float"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            animationDelay: `${particle.delay}s`,
            opacity: 0.45 + progress.openedWishCount * 0.015,
          }}
        />
      ))}
    </div>
  );
}
