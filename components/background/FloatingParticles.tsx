"use client";

import { useMemo } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function FloatingParticles() {
  const reducedMotion = useReducedMotion();
  const particles = useMemo(
    () =>
      Array.from({ length: reducedMotion ? 8 : 30 }, (_, index) => ({
        id: index,
        left: (index * 23) % 100,
        top: (index * 41) % 100,
        delay: index * 0.18,
      })),
    [reducedMotion],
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
          }}
        />
      ))}
    </div>
  );
}
