"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { siteContent } from "@/lib/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Hand-placed scatter slots so stars read as an organic constellation
// rather than a grid. Extra wishes beyond this list wrap with a small
// deterministic jitter so nothing overlaps.
const SCATTER_SLOTS: [number, number][] = [
  [12, 22],
  [30, 10],
  [48, 26],
  [64, 14],
  [80, 24],
  [92, 40],
  [8, 52],
  [24, 66],
  [40, 48],
  [58, 64],
  [74, 50],
  [88, 66],
];

function getPosition(index: number) {
  const base = SCATTER_SLOTS[index % SCATTER_SLOTS.length];
  const wrap = Math.floor(index / SCATTER_SLOTS.length);
  const jitterX = ((wrap * 7) % 9) - 4;
  const jitterY = ((wrap * 11) % 9) - 4;
  return {
    left: Math.min(94, Math.max(6, base[0] + jitterX)),
    top: Math.min(72, Math.max(8, base[1] + jitterY)),
  };
}

// How far (in normalized 0-100 viewBox units) to pull each line endpoint
// back from the star's center so the line visibly touches the star's rim
// instead of disappearing underneath its center.
const STAR_TOUCH_RADIUS = 2.6;

function trimLineToStarEdges(
  from: { left: number; top: number },
  to: { left: number; top: number },
) {
  const dx = to.left - from.left;
  const dy = to.top - from.top;
  const distance = Math.hypot(dx, dy) || 1;
  const ux = dx / distance;
  const uy = dy / distance;
  const clamp = Math.min(STAR_TOUCH_RADIUS, distance / 2 - 0.1);
  return {
    x1: from.left + ux * clamp,
    y1: from.top + uy * clamp,
    x2: to.left - ux * clamp,
    y2: to.top - uy * clamp,
  };
}

// Purely decorative backdrop stars, deterministic so there's no
// server/client hydration mismatch.
const BACKDROP_STARS = Array.from({ length: 45 }, (_, index) => ({
  id: index,
  left: (index * 53) % 100,
  top: (index * 37) % 100,
  size: 1 + ((index * 17) % 2),
  delay: (index % 10) * 0.35,
}));

export function WishConstellation() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const previousIndexRef = useRef<number | null>(null);

  const positions = useMemo(
    () => siteContent.wishes.map((_, index) => getPosition(index)),
    [],
  );

  const activeWish = siteContent.wishes[activeIndex];
  const previousIndex = previousIndexRef.current;
  const linePath =
    previousIndex !== null
      ? { from: positions[previousIndex], to: positions[activeIndex] }
      : null;

  function selectWish(index: number) {
    if (index === activeIndex) return;
    previousIndexRef.current = activeIndex;
    setActiveIndex(index);
  }

  return (
    <section id="wishes" className="cinematic-section" data-scene>
      <div className="section-shell">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Scene 06</p>
        <h2 className="mt-4 font-display text-5xl text-white sm:text-7xl">Wish constellation</h2>
        <p className="mt-3 max-w-xl text-sm leading-7 text-white/60">
          Tap a star to trace a new wish into the sky.
        </p>

        <div className="relative mt-12 min-h-[360px] overflow-hidden rounded-lg border border-white/10 bg-midnight/60 sm:min-h-[460px]">
          {BACKDROP_STARS.map((star) => (
            <span
              key={star.id}
              className="absolute rounded-full bg-white/50 animate-twinkle"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: star.size,
                height: star.size,
                animationDelay: `${star.delay}s`,
              }}
              aria-hidden
            />
          ))}

          {linePath && (
            <svg
              className="absolute inset-0 size-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden
            >
              {(() => {
                const trimmed = trimLineToStarEdges(linePath.from, linePath.to);
                return (
                  <motion.line
                    key={`${previousIndex}-${activeIndex}`}
                    x1={trimmed.x1}
                    y1={trimmed.y1}
                    x2={trimmed.x2}
                    y2={trimmed.y2}
                    stroke="rgba(250,204,21,.85)"
                    strokeWidth="0.4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: reducedMotion ? 0 : 0.7, ease: "easeInOut" }}
                  />
                );
              })()}
            </svg>
          )}

          {siteContent.wishes.map((wish, index) => {
            const pos = positions[index];
            const isActive = index === activeIndex;
            return (
              <motion.button
                key={wish.id}
                type="button"
                onClick={() => selectWish(index)}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={reducedMotion ? undefined : { scale: 1.15 }}
                className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center p-2"
                style={{ left: `${pos.left}%`, top: `${pos.top}%` }}
                aria-label={`Reveal wish ${index + 1}`}
                aria-pressed={isActive}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-wish-ring"
                    className="absolute size-12 rounded-full border border-stargold/70"
                    animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
                    transition={{
                      duration: 1.6,
                      repeat: reducedMotion ? 0 : Infinity,
                      ease: "easeOut",
                    }}
                  />
                )}
                <span
                  className={`grid size-9 place-items-center rounded-full text-lg transition-all ${
                    isActive
                      ? "scale-110 bg-stargold text-midnight shadow-gold"
                      : "animate-twinkle bg-white/80 text-midnight shadow-gold/40"
                  }`}
                >
                  ✦
                </span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeWish?.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
          >
            <GlassCard className="mt-6 p-6">
              <p className="text-lg leading-8 text-white" aria-live="polite">
                {activeWish?.wishText}
              </p>
            </GlassCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}