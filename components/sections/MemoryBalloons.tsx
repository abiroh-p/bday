"use client";

import Image from "next/image";
import { useState } from "react";
import { FiX } from "react-icons/fi";
import { Confetti } from "@/components/effects/Confetti";
import { GlassCard } from "@/components/ui/GlassCard";
import type { Memory } from "@/types/content";
import { siteContent } from "@/lib/content";

const balloonStyles = [
  "left-[5%] top-[24%] bg-roseglow/80 delay-0",
  "left-[18%] top-[44%] bg-lavender/80 delay-300",
  "left-[32%] top-[18%] bg-moonblue/75 delay-700",
  "left-[48%] top-[48%] bg-stargold/70 delay-1000",
  "left-[66%] top-[22%] bg-roseglow/70 delay-500",
  "left-[82%] top-[40%] bg-lavender/75 delay-200",
];

export function MemoryBalloons() {
  const [active, setActive] = useState<Memory | null>(null);
  const [confetti, setConfetti] = useState(false);

  const openMemory = (memory: Memory) => {
    setActive(memory);
    setConfetti(memory.effect === "confetti");
    if (memory.effect === "sound" && memory.soundSrc) {
      const audio = new Audio(memory.soundSrc);
      audio.volume = 0.35;
      audio.play().catch((err) => {
        // Prevent unhandled promise rejection when the source is missing or unsupported
        // (e.g. user agent reports NotSupportedError / MEDIA_ERR_SRC_NOT_SUPPORTED)
        // Log for diagnostics and continue without breaking the UI.
        // eslint-disable-next-line no-console
        console.warn("Audio playback failed for", memory.soundSrc, err);
      });
    }
    window.setTimeout(() => setConfetti(false), 1700);
  };

  return (
    <section id="memories" className="cinematic-section overflow-hidden" data-scene>
      <div className="section-shell">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Scene 01</p>
        <h2 className="mt-4 font-display text-5xl text-white sm:text-7xl">Floating memory balloons</h2>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-white/72">
          Tiny moments drift upward. Touch one and it opens like a secret kept by the sky.
        </p>
      </div>
      <Confetti active={confetti} />
      <div className="absolute inset-x-0 bottom-0 top-28">
        {siteContent.memories.map((memory, index) => (
          <button
            key={memory.id}
            type="button"
            onClick={() => openMemory(memory)}
            className={`absolute grid size-24 place-items-center rounded-[48%_52%_50%_50%] shadow-glow animate-float transition hover:scale-110 focus-visible:scale-110 sm:size-32 ${balloonStyles[index % balloonStyles.length]}`}
            aria-label={`Open memory ${index + 1}`}
          >
            <span className="absolute -bottom-14 h-16 w-px bg-white/30" />
            <span className="text-2xl text-white">♡</span>
          </button>
        ))}
      </div>
      {active && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-midnight/80 px-4 backdrop-blur-md">
          <GlassCard className="relative max-w-md overflow-hidden p-4">
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close memory"
              className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-midnight/70 text-white"
            >
              <FiX aria-hidden />
            </button>
            <Image
              src={active.image}
              alt={active.caption}
              width={720}
              height={520}
              className="aspect-[4/3] w-full rounded-md object-cover"
            />
            <p className="mt-4 text-base leading-7 text-white/82">{active.caption}</p>
          </GlassCard>
        </div>
      )}
    </section>
  );
}
