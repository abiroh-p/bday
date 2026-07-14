"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { siteContent } from "@/lib/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Phase = "waiting" | "falling" | "unfolding" | "writing" | "complete";

const PHASE_ORDER: Phase[] = ["waiting", "falling", "unfolding", "writing", "complete"];

export function FinalLetter() {
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("waiting");
  const [started, setStarted] = useState(false);

  const paragraphs = siteContent.letter.body.split("\n\n");

  useEffect(() => {
    if (started) setPhase("falling");
  }, [started]);

  useEffect(() => {
    if (phase === "waiting" || phase === "complete") return;

    const durations: Record<Phase, number> = {
      waiting: 0,
      falling: reducedMotion ? 200 : 1600,
      unfolding: reducedMotion ? 200 : 1100,
      writing: reducedMotion ? 300 : paragraphs.length * 1400 + 600,
      complete: Infinity,
    };

    const currentIndex = PHASE_ORDER.indexOf(phase);
    const next = PHASE_ORDER[currentIndex + 1];
    if (!next) return;

    const timer = window.setTimeout(() => setPhase(next), durations[phase]);
    return () => window.clearTimeout(timer);
  }, [phase, reducedMotion, paragraphs.length]);

  const isFalling = phase === "falling";
  const isUnfoldingOrLater = phase === "unfolding" || phase === "writing" || phase === "complete";
  const isWritingOrLater = phase === "writing" || phase === "complete";

  return (
    <section id="letter" className="cinematic-section" data-scene>
      <div className="section-shell max-w-3xl">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Scene 09</p>

        <motion.div className="mt-8" onViewportEnter={() => setStarted(true)} viewport={{ once: true, amount: 0.4 }}>
          <motion.article
            initial={{ y: -160, opacity: 0, rotate: -4 }}
            animate={
              phase === "waiting"
                ? { y: -160, opacity: 0, rotate: -4 }
                : isFalling
                  ? { y: 0, opacity: 1, rotate: [-4, 3, -1, 0] }
                  : { y: 0, opacity: 1, rotate: 0 }
            }
            transition={{ duration: reducedMotion ? 0.3 : 1.6, ease: "easeOut" }}
            style={{ transformOrigin: "top center" }}
            className="rounded-lg bg-[#fff8eb] text-midnight shadow-2xl"
          >
            <motion.div
              initial={{ scaleY: 0.18, opacity: 0.6 }}
              animate={isUnfoldingOrLater ? { scaleY: 1, opacity: 1 } : { scaleY: 0.18, opacity: 0.6 }}
              transition={{ duration: reducedMotion ? 0.3 : 1.1, ease: "easeOut" }}
              style={{ transformOrigin: "top center" }}
              className="overflow-hidden p-8 sm:p-12"
            >
              <h2 className="font-display text-5xl">A letter for you</h2>

              <div className="mt-8 space-y-6 font-display text-3xl leading-10">
                {paragraphs.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    className="whitespace-pre-line"
                    initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                    animate={
                      isWritingOrLater
                        ? { opacity: 1, y: 0, filter: "blur(0px)" }
                        : { opacity: 0, y: 14, filter: "blur(4px)" }
                    }
                    transition={{
                      duration: reducedMotion ? 0.3 : 0.9,
                      delay: reducedMotion ? index * 0.1 : index * 1.4,
                    }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === "complete" ? 1 : 0 }}
                transition={{
                  duration: 0.8,
                  delay: reducedMotion ? 0.2 : paragraphs.length * 1.4,
                }}
                className="mt-10 text-right font-display text-4xl"
              >
                {siteContent.letter.signature}
              </motion.p>
            </motion.div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
