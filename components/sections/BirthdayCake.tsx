"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Confetti } from "@/components/effects/Confetti";
import { Fireworks } from "@/components/effects/Fireworks";
import { HeartParticles } from "@/components/effects/HeartParticles";
import { GlowButton } from "@/components/ui/GlowButton";
import { siteContent } from "@/lib/content";

const CANDLE_PALETTES = ["from-white to-roseglow", "from-white to-moonblue", "from-white to-lavender"];

const SPRINKLE_COLORS = ["bg-stargold", "bg-moonblue", "bg-lavender", "bg-white"];
const SPRINKLES = Array.from({ length: 14 }, (_, index) => ({
  id: index,
  left: ((index * 37) % 90) + 5,
  top: ((index * 53) % 55) + 8,
  rotate: (index * 47) % 180,
  color: SPRINKLE_COLORS[index % SPRINKLE_COLORS.length],
}));

const DRIP_HEIGHTS = [14, 22, 10, 26, 16, 20, 12];

function SmokeWisp() {
  return (
    <motion.span
      className="pointer-events-none absolute -top-1 size-3 rounded-full bg-white/40 blur-[2px]"
      initial={{ opacity: 0.85, y: 0, scale: 0.6 }}
      animate={{ opacity: 0, y: -28, scale: 1.5 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      aria-hidden
    />
  );
}

export function BirthdayCake() {
  const [blownCount, setBlownCount] = useState(0);
  const [celebrating, setCelebrating] = useState(false);

  const totalCandles = siteContent.cake.blowMessages.length;
  const currentMessage = blownCount > 0 ? siteContent.cake.blowMessages[blownCount - 1] : null;
  const allBlown = blownCount >= totalCandles;

  useEffect(() => {
    if (!allBlown) return;
    const timer = setTimeout(() => setCelebrating(true), 500);
    return () => clearTimeout(timer);
  }, [allBlown]);

  function handleBlow() {
    if (allBlown) return;
    setBlownCount((count) => count + 1);
  }

  return (
    <section id="cake" className="cinematic-section grid place-items-center overflow-hidden" data-scene>
      <Confetti active={celebrating} />
      <Fireworks active={celebrating} />
      <HeartParticles active={celebrating} />
      <div className="section-shell text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Scene 08</p>
        <h2 className="mt-4 font-display text-5xl text-white sm:text-7xl">Make the wish</h2>

        <div className="mx-auto mt-14 max-w-sm">
          <div className="mx-auto flex justify-center gap-5">
            {Array.from({ length: totalCandles }).map((_, index) => {
              const isBlown = index < blownCount;
              const palette = CANDLE_PALETTES[index % CANDLE_PALETTES.length];
              return (
                <div key={index} className="relative flex flex-col items-center">
                  {isBlown ? (
                    <>
                      <span className="mb-1 size-1.5 rounded-full bg-white/20" />
                      <SmokeWisp />
                    </>
                  ) : (
                    <span className="mb-1 size-5 animate-flame rounded-full bg-stargold blur-[1px]" />
                  )}
                  <span className={`h-20 w-4 rounded-sm bg-gradient-to-b ${palette}`} />
                </div>
              );
            })}
          </div>

          <div className="relative overflow-visible rounded-t-[3rem] bg-gradient-to-b from-roseglow to-pink-400 shadow-glow">
            <div className="h-20">
              <div className="absolute inset-x-10 top-2 h-6 rounded-full bg-white/25 blur-md" aria-hidden />
              {SPRINKLES.map((sprinkle) => (
                <span
                  key={sprinkle.id}
                  className={`absolute size-1.5 rounded-full ${sprinkle.color}`}
                  style={{
                    left: `${sprinkle.left}%`,
                    top: `${sprinkle.top}%`,
                    transform: `rotate(${sprinkle.rotate}deg)`,
                  }}
                  aria-hidden
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 flex translate-y-1/2 justify-center gap-4 px-6" aria-hidden>
                {DRIP_HEIGHTS.map((height, index) => (
                  <span
                    key={index}
                    className="w-3 rounded-b-full bg-gradient-to-b from-roseglow to-pink-400"
                    style={{ height: `${height}px` }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="h-24 rounded-b-[3rem] bg-gradient-to-b from-lavender to-plum shadow-glow" />

          <div className="relative mt-2">
            <div className="mx-auto h-4 w-56 rounded-full bg-stargold/90 shadow-gold" />
            <div className="mx-auto -mt-1 h-3 w-64 rounded-full bg-black/30 blur-md" aria-hidden />
          </div>
        </div>

        <div className="mt-8 min-h-10">
          <AnimatePresence mode="wait">
            {currentMessage && (
              <motion.p
                key={blownCount}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="font-display text-2xl text-roseglow sm:text-3xl"
              >
                {currentMessage}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-6">
          <GlowButton onClick={handleBlow} disabled={allBlown}>
            {allBlown ? "🎉" : "Blow the Candles"}
          </GlowButton>
        </div>
      </div>
    </section>
  );
}
