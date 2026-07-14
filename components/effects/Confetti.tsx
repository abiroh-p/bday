"use client";

import { useMemo } from "react";

const confettiClasses = [
  "left-[6%] top-[14%] bg-roseglow delay-0",
  "left-[18%] top-[24%] bg-stargold delay-75",
  "left-[28%] top-[10%] bg-moonblue delay-150",
  "left-[42%] top-[20%] bg-lavender delay-200",
  "left-[56%] top-[12%] bg-roseglow delay-300",
  "left-[66%] top-[28%] bg-stargold delay-500",
  "left-[78%] top-[16%] bg-moonblue delay-700",
  "left-[88%] top-[32%] bg-lavender delay-1000",
];

export function Confetti({ active }: { active: boolean }) {
  const pieces = useMemo(() => confettiClasses, []);

  if (!active) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {pieces.map((className, index) => (
        <span
          key={className}
          className={`absolute h-3 w-1.5 rounded-sm ${className} animate-[fall_1.8s_ease-out_forwards]`}
          style={{ transform: `rotate(${index * 22}deg)` }}
        />
      ))}
    </div>
  );
}
