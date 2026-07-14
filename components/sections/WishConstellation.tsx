"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { siteContent } from "@/lib/content";

const positions = [
  "left-[18%] top-[26%]",
  "left-[42%] top-[44%]",
  "left-[66%] top-[24%]",
  "left-[78%] top-[58%]",
];

export function WishConstellation() {
  const [activeWish, setActiveWish] = useState(siteContent.wishes[0]);

  return (
    <section id="wishes" className="cinematic-section" data-scene>
      <div className="section-shell">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Scene 06</p>
        <h2 className="mt-4 font-display text-5xl text-white sm:text-7xl">Wish constellation</h2>
        <div className="relative mt-12 min-h-[520px] overflow-hidden rounded-lg border border-white/10 bg-midnight/60">
          <svg className="absolute inset-0 size-full opacity-50" viewBox="0 0 100 100" aria-hidden>
            <polyline points="18,26 42,44 66,24 78,58" fill="none" stroke="rgba(250,204,21,.65)" strokeWidth="0.35" />
          </svg>
          {siteContent.wishes.map((wish, index) => (
            <button
              key={wish.id}
              type="button"
              onClick={() => setActiveWish(wish)}
              className={`absolute ${positions[index % positions.length]} grid size-12 place-items-center rounded-full bg-white text-midnight shadow-gold transition hover:scale-110`}
              aria-label={`Reveal wish ${index + 1}`}
            >
              ✦
            </button>
          ))}
          <GlassCard className="absolute bottom-6 left-6 right-6 p-6">
            <p className="text-lg leading-8 text-white">{activeWish?.wishText}</p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
