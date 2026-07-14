"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Phase =
  | "silence"
  | "firstStar"
  | "stars"
  | "shooting"
  | "sunrise"
  | "finalWords"
  | "airplane"
  | "settled";

const PHASE_ORDER: Phase[] = [
  "silence",
  "firstStar",
  "stars",
  "shooting",
  "sunrise",
  "finalWords",
  "airplane",
  "settled",
];

// Full-motion durations, in ms. Collapsed to short fixed steps under
// prefers-reduced-motion so the narrative still progresses without the
// long ambient holds.
const DURATIONS: Record<Phase, number> = {
  silence: 2600,
  firstStar: 1400,
  stars: 1800,
  shooting: 3200,
  sunrise: 16000,
  finalWords: 8200,
  airplane: 3400,
  settled: Infinity,
};

const REDUCED_DURATIONS: Record<Phase, number> = {
  silence: 400,
  firstStar: 400,
  stars: 400,
  shooting: 600,
  sunrise: 900,
  finalWords: 2400,
  airplane: 900,
  settled: Infinity,
};

// Calm, sparse star field — dimmer and fewer than the main site background,
// since this sky is meant to feel quiet rather than dazzling.
const CALM_STARS = Array.from({ length: 36 }, (_, index) => ({
  id: index,
  left: (index * 41) % 100,
  top: (index * 23) % 70,
  delay: (index % 12) * 0.25,
  size: 1 + ((index * 7) % 2),
}));

const SKY_STAGES = [
  "linear-gradient(to top, #060a1c, #0b1330)",
  "linear-gradient(to top, #150b2e, #3b2166)",
  "linear-gradient(to top, #4a1f43, #c65f91)",
  "linear-gradient(to top, #7a2f3a, #ff9a56)",
  "linear-gradient(to top, #7fb3d5, #d9ecfb)",
];

export function SunriseFinale({
  active,
  preShootingLines,
  sunriseLines,
  airplaneLine,
  hiddenMessage,
}: {
  active: boolean;
  preShootingLines: string[];
  sunriseLines: string[];
  airplaneLine: string;
  hiddenMessage: string;
}) {
  const reducedMotion = useReducedMotion();
  const durations = reducedMotion ? REDUCED_DURATIONS : DURATIONS;

  const [phase, setPhase] = useState<Phase>("silence");
  const [preLineIndex, setPreLineIndex] = useState(0);
  const [sunriseLineIndex, setSunriseLineIndex] = useState(0);
  const [starRevealed, setStarRevealed] = useState(false);

  // Advance through the phase sequence.
  useEffect(() => {
    if (!active) return;
    const currentIndex = PHASE_ORDER.indexOf(phase);
    const next = PHASE_ORDER[currentIndex + 1];
    if (!next) return;

    const timer = window.setTimeout(() => setPhase(next), durations[phase]);
    return () => window.clearTimeout(timer);
  }, [active, phase, durations]);

  // Cycle the two "before it ends" lines during the shooting-star phase.
  useEffect(() => {
    if (phase !== "shooting") return;
    const half = durations.shooting / 2;
    const timer = window.setTimeout(() => setPreLineIndex(1), half);
    return () => window.clearTimeout(timer);
  }, [phase, durations]);

  // Cycle sunrise lines one at a time during finalWords.
  useEffect(() => {
    if (phase !== "finalWords") return;
    const step = durations.finalWords / sunriseLines.length;
    const timers = sunriseLines.map((_, index) =>
      window.setTimeout(() => setSunriseLineIndex(index), step * index),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [phase, durations, sunriseLines]);

  if (!active) return null;

  const showStars = phase !== "silence";
  const showSky = phase === "sunrise" || phase === "finalWords" || phase === "airplane" || phase === "settled";
  const skyStageCount =
    phase === "sunrise" ? SKY_STAGES.length : phase === "silence" || phase === "firstStar" || phase === "stars" || phase === "shooting" ? 0 : SKY_STAGES.length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-[80] overflow-hidden bg-black"
      role="dialog"
      aria-label="Final surprise"
    >
      {/* Sunrise sky stages, crossfading on top of one another */}
      {showSky &&
        SKY_STAGES.map((gradient, index) => (
          <motion.div
            key={gradient}
            className="absolute inset-0"
            style={{ background: gradient }}
            initial={{ opacity: 0 }}
            animate={{ opacity: index < skyStageCount ? 1 : 0 }}
            transition={{
              duration: reducedMotion ? 0.3 : durations.sunrise / SKY_STAGES.length / 1000,
              delay: reducedMotion ? index * 0.1 : (index * durations.sunrise) / SKY_STAGES.length / 1000,
              ease: "easeInOut",
            }}
          />
        ))}

      {/* Calm star field, fades out once the sunrise begins */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: phase === "sunrise" || showSky ? 0 : 1 }}
        transition={{ duration: reducedMotion ? 0.3 : 3 }}
      >
        {showStars &&
          CALM_STARS.map((star) => (
            <motion.span
              key={star.id}
              className="absolute rounded-full bg-white animate-twinkle"
              style={{ left: `${star.left}%`, top: `${star.top}%`, width: star.size, height: star.size }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 + ((star.id * 13) % 4) * 0.1 }}
              transition={{ duration: reducedMotion ? 0.2 : 0.9, delay: reducedMotion ? 0 : star.delay }}
            />
          ))}
      </motion.div>

      {/* Shooting star + pre-sunrise lines */}
      {phase === "shooting" && (
        <>
          {!reducedMotion && (
            <motion.span
              className="absolute left-[-10%] top-[28%] h-px w-32 bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_30px_rgba(255,255,255,0.9)]"
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{ x: "120vw", y: 160, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.2, ease: "easeIn" }}
            />
          )}
          <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center px-6">
            <AnimatePresence mode="wait">
              <motion.p
                key={preLineIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6 }}
                className="font-display text-3xl text-white/90 sm:text-5xl"
              >
                {preShootingLines[preLineIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
        </>
      )}

      {/* Single early star, before the rest of the field appears */}
      {phase === "firstStar" && (
        <motion.span
          className="absolute left-1/2 top-1/3 size-1.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_14px_rgba(255,255,255,0.9)]"
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reducedMotion ? 0.2 : 1.1 }}
        />
      )}

      {/* Sun glow rising during sunrise */}
      {(phase === "sunrise" || phase === "finalWords" || phase === "airplane" || phase === "settled") && (
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reducedMotion ? 0.3 : 6, delay: reducedMotion ? 0.2 : 8 }}
          style={{
            background: "radial-gradient(circle at 50% 100%, rgba(255,244,214,0.85), transparent 60%)",
          }}
        />
      )}

      {/* Final words near the horizon */}
      {(phase === "finalWords" || phase === "airplane" || phase === "settled") && (
        <div className="absolute inset-x-0 bottom-24 flex justify-center px-6 sm:bottom-32">
          <AnimatePresence mode="wait">
            <motion.p
              key={sunriseLineIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.7 }}
              className="max-w-xl whitespace-pre-line text-center font-display text-2xl leading-tight text-midnight/90 sm:text-4xl"
            >
              {sunriseLines[Math.min(sunriseLineIndex, sunriseLines.length - 1)]}
            </motion.p>
          </AnimatePresence>
        </div>
      )}

      {/* Paper airplane crossing the sky */}
      {phase === "airplane" && (
        <motion.svg
          viewBox="0 0 24 24"
          className="absolute left-0 top-1/4 size-8 text-midnight/80"
          fill="currentColor"
          initial={{ x: "-10vw", y: 0, opacity: 0, rotate: 20 }}
          animate={{ x: "110vw", y: -60, opacity: [0, 1, 1, 0], rotate: 20 }}
          transition={{ duration: reducedMotion ? 0.6 : 3, ease: "easeInOut" }}
          aria-hidden
        >
          <path d="M2 12L21 3L14 21L11 13L2 12Z" />
        </motion.svg>
      )}

      {/* Final settled line where the airplane disappeared */}
      {phase === "settled" && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute right-10 top-1/4 max-w-[12rem] -translate-y-1/2 text-right font-display text-lg text-midnight/70 sm:text-xl"
        >
          {airplaneLine}
        </motion.p>
      )}

      {/* Hidden star easter egg, only reachable once everything has settled */}
      {phase === "settled" && (
        <button
          type="button"
          onClick={() => setStarRevealed((value) => !value)}
          aria-label="A quiet star"
          className="absolute left-10 top-10 grid size-8 place-items-center"
        >
          <span className="size-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]" />
        </button>
      )}
      <AnimatePresence>
        {starRevealed && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.4 }}
            className="absolute left-10 top-20 max-w-xs whitespace-pre-line rounded-md bg-midnight/90 p-4 text-sm leading-6 text-white shadow-lg"
          >
            {hiddenMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}