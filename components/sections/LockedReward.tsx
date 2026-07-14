"use client";

import { type FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { siteContent } from "@/lib/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Status = "idle" | "wrong" | "correct";

function UnlockBurst() {
  const sparks = Array.from({ length: 10 }, (_, index) => {
    const angle = (index / 10) * Math.PI * 2;
    return {
      id: index,
      x: Math.cos(angle) * 60,
      y: Math.sin(angle) * 60,
      delay: (index % 5) * 0.02,
    };
  });

  return (
    <>
      {sparks.map((spark) => (
        <motion.span
          key={spark.id}
          className="pointer-events-none absolute left-1/2 top-1/2 size-1.5 rounded-full bg-stargold shadow-[0_0_12px_rgba(250,204,21,0.9)]"
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ x: spark.x, y: spark.y, opacity: 0, scale: 0.4 }}
          transition={{ duration: 0.8, delay: spark.delay, ease: "easeOut" }}
          aria-hidden
        />
      ))}
    </>
  );
}

export function LockedReward() {
  const reducedMotion = useReducedMotion();
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const { question, answer, rewardMessage } = siteContent.lockPuzzle;
  const isCorrect = status === "correct";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isCorrect) return;

    const normalized = value.trim().toLowerCase();
    if (normalized.length > 0 && normalized === answer.trim().toLowerCase()) {
      setStatus("correct");
    } else {
      setStatus("wrong");
    }
  }

  return (
    <section id="lock" className="cinematic-section" data-scene>
      <div className="section-shell flex flex-col items-center text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Scene 07</p>
        <h2 className="mt-4 font-display text-5xl text-white sm:text-7xl">One little lock</h2>
        <p className="mt-3 max-w-md text-sm leading-7 text-white/60">
          Solve it, and the sky will hand you a key.
        </p>

        <div className="relative mt-14 grid place-items-center">
          <svg viewBox="0 0 100 100" className="size-24" aria-hidden>
            <motion.path
              d="M30 45 V32 a20 20 0 0 1 40 0 V45"
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              stroke={isCorrect ? "#facc15" : "rgba(255,255,255,0.55)"}
              style={{ transformOrigin: "70px 45px" }}
              animate={{ rotate: isCorrect ? -35 : 0 }}
              transition={{ type: "spring", stiffness: 130, damping: 12 }}
            />
            <motion.rect
              x="22"
              y="45"
              width="56"
              height="42"
              rx="8"
              animate={{
                fill: isCorrect ? "#facc15" : "rgba(255,255,255,0.92)",
                scale: isCorrect ? 1.04 : 1,
              }}
              style={{ transformOrigin: "50px 66px" }}
              transition={{ duration: 0.4 }}
            />
            <circle cx="50" cy="64" r="5" fill="#050816" />
            <rect x="47" y="64" width="6" height="12" rx="3" fill="#050816" />
          </svg>
          {isCorrect && !reducedMotion && <UnlockBurst />}
        </div>

        <AnimatePresence mode="wait">
          {!isCorrect ? (
            <motion.form
              key="puzzle"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: 1,
                y: 0,
                x: status === "wrong" && !reducedMotion ? [0, -8, 8, -8, 0] : 0,
              }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: status === "wrong" ? 0.4 : 0.5 }}
              className="mt-10 flex w-full max-w-sm flex-col items-center gap-4"
            >
              <p className="font-display text-4xl text-white">{question}</p>
              <input
                type="text"
                inputMode="numeric"
                value={value}
                onChange={(event) => {
                  setValue(event.target.value);
                  if (status === "wrong") setStatus("idle");
                }}
                placeholder="Your answer"
                aria-label="Your answer"
                className="w-full rounded-md border border-white/20 bg-white/10 px-4 py-3 text-center text-lg text-white placeholder-white/40 outline-none focus:border-stargold focus:ring-2 focus:ring-stargold/60"
              />
              <button
                type="submit"
                className="rounded-md bg-stargold px-8 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-midnight shadow-gold transition hover:scale-105"
              >
                Unlock
              </button>
              <p className="min-h-5 text-sm text-roseglow" aria-live="polite">
                {status === "wrong" ? "Hmm, not quite. Try again." : ""}
              </p>
            </motion.form>
          ) : (
            <motion.div
              key="reward"
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-10 w-full max-w-md"
            >
              <GlassCard className="p-8">
                <p className="text-sm uppercase tracking-[0.3em] text-stargold/80">Key found</p>
                <p className="mt-3 font-display text-2xl leading-9 text-white sm:text-3xl">
                  {rewardMessage}
                </p>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}