"use client";

import { useState } from "react";
import { Confetti } from "@/components/effects/Confetti";
import { Fireworks } from "@/components/effects/Fireworks";
import { HeartParticles } from "@/components/effects/HeartParticles";
import { GlowButton } from "@/components/ui/GlowButton";

export function BirthdayCake() {
  const [celebrating, setCelebrating] = useState(false);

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
            {[0, 1, 2].map((candle) => (
              <div key={candle} className="flex flex-col items-center">
                <span className={`mb-1 size-5 rounded-full bg-stargold blur-[1px] ${celebrating ? "opacity-0" : "animate-flame"}`} />
                <span className="h-20 w-4 rounded-sm bg-gradient-to-b from-white to-roseglow" />
              </div>
            ))}
          </div>
          <div className="h-20 rounded-t-[3rem] bg-gradient-to-b from-roseglow to-pink-400 shadow-glow" />
          <div className="h-24 rounded-b-[3rem] bg-gradient-to-b from-lavender to-plum shadow-glow" />
          <div className="mx-auto h-8 w-52 rounded-b-full bg-stargold/80" />
        </div>
        <div className="mt-10">
          <GlowButton onClick={() => setCelebrating(true)}>Blow the Candles</GlowButton>
        </div>
      </div>
    </section>
  );
}
