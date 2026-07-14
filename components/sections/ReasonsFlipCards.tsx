"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { siteContent } from "@/lib/content";

export function ReasonsFlipCards() {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  return (
    <section id="reasons" className="cinematic-section" data-scene>
      <div className="section-shell">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Scene 04</p>
        <h2 className="mt-4 font-display text-5xl text-white sm:text-7xl">Reasons you are amazing</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteContent.reasons.map((item, index) => {
            const isFlipped = flipped[item.id];
            return (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.035 }}
                onClick={() => setFlipped((state) => ({ ...state, [item.id]: !state[item.id] }))}
                className="perspective-1000 h-44 text-left"
                aria-pressed={Boolean(isFlipped)}
              >
                <span
                  className={`preserve-3d relative block size-full transition-transform duration-500 ${isFlipped ? "rotate-y-180" : ""}`}
                >
                  <span className="backface-hidden absolute inset-0 grid place-items-center rounded-lg border border-white/15 bg-white/10 p-5 text-center shadow-glow backdrop-blur-xl">
                    <span className="font-display text-3xl text-white">♡</span>
                    <span className="mt-2 block text-sm text-white/70">Click me</span>
                  </span>
                  <span className="backface-hidden absolute inset-0 grid rotate-y-180 place-items-center rounded-lg border border-roseglow/30 bg-roseglow/15 p-5 text-center shadow-glow backdrop-blur-xl">
                    <span className="text-sm leading-7 text-white">{item.reason}</span>
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
