"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/lib/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Glow colors cycle behind each quote so consecutive lines don't blur
// together, while the quote text itself always stays legible white/cream.
const GLOW_BLOBS = ["bg-roseglow/30", "bg-stargold/25", "bg-moonblue/25", "bg-lavender/30"];

// A handful of tiny sparks drifting near each quote to reinforce the
// "luminous" idea without repeating the star motif used elsewhere.
function Sparks({ seed }: { seed: number }) {
  const sparks = Array.from({ length: 5 }, (_, index) => ({
    id: index,
    left: ((seed * 31 + index * 19) % 100),
    top: ((seed * 17 + index * 23) % 100),
    delay: (index % 5) * 0.4,
  }));

  return (
    <>
      {sparks.map((spark) => (
        <span
          key={spark.id}
          className="absolute size-1 rounded-full bg-white/80 shadow-[0_0_10px_rgba(255,255,255,0.8)] animate-twinkle"
          style={{
            left: `${spark.left}%`,
            top: `${spark.top}%`,
            animationDelay: `${spark.delay}s`,
          }}
          aria-hidden
        />
      ))}
    </>
  );
}

export function FloatingQuotes() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="quotes" className="cinematic-section" data-scene>
      <div className="section-shell">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Scene 07</p>
        <h2 className="mt-4 font-display text-5xl text-white sm:text-7xl">Little lines for a luminous heart</h2>
        <p className="mt-3 max-w-xl text-sm leading-7 text-white/60">
          Words that drifted past me, and stayed.
        </p>

        <div className="relative mt-20 flex flex-col gap-24 sm:mt-28 sm:gap-32">
          {siteContent.quotes.map((quote, index) => {
            const isEven = index % 2 === 0;
            const glow = GLOW_BLOBS[index % GLOW_BLOBS.length];

            return (
              <motion.div
                key={`${quote}-${index}`}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className={`relative max-w-2xl ${isEven ? "self-start text-left" : "self-end text-right"}`}
              >
                <motion.span
                  aria-hidden
                  className={`pointer-events-none absolute -z-10 size-56 rounded-full blur-3xl ${glow} ${isEven ? "-left-8 -top-10" : "-right-8 -top-10"}`}
                  animate={
                    reducedMotion
                      ? undefined
                      : { scale: [1, 1.18, 1], opacity: [0.4, 0.65, 0.4] }
                  }
                  transition={{
                    duration: 5 + (index % 3),
                    repeat: reducedMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                />
                {!reducedMotion && <Sparks seed={index} />}
                <p className="relative font-display text-3xl leading-tight text-white sm:text-5xl">
                  "{quote}"
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}