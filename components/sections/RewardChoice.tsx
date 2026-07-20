"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { GlassCard } from "@/components/ui/GlassCard";
import { siteContent } from "@/lib/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Phase = "quiz" | "reward" | "result";
type ResultVariant = "direct" | "redirect";

export function RewardChoice() {
  const reducedMotion = useReducedMotion();
  const { questions, options, photo, directChoiceMessage, redirectMessage } = siteContent.rewardChoice;

  const [phase, setPhase] = useState<Phase>("quiz");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [shake, setShake] = useState(false);
  const [resultVariant, setResultVariant] = useState<ResultVariant>("direct");

  const currentQuestion = questions[questionIndex];
  const isLastQuestion = questionIndex === questions.length - 1;

  function handleAnswer(optionIndex: number) {
    if (optionIndex === currentQuestion.answerIndex) {
      if (isLastQuestion) {
        setPhase("reward");
      } else {
        setQuestionIndex((index) => index + 1);
      }
    } else {
      setShake(true);
      window.setTimeout(() => setShake(false), 500);
    }
  }

  function handleReward(index: number) {
    setResultVariant(index === options.length - 1 ? "direct" : "redirect");
    setPhase("result");
  }

  return (
    <section id="reward" className="cinematic-section" data-scene>
      <div className="section-shell flex flex-col items-center text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Scene 07</p>
        <h2 className="mt-4 font-display text-5xl text-white sm:text-7xl">Guess &amp; win</h2>

        <AnimatePresence mode="wait">
          {phase === "quiz" && (
            <motion.div
              key={`question-${questionIndex}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{
                opacity: 1,
                y: 0,
                x: shake && !reducedMotion ? [0, -8, 8, -8, 0] : 0,
              }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: shake ? 0.4 : 0.5 }}
              className="mt-10 flex w-full max-w-sm flex-col items-center gap-6"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                Question {questionIndex + 1} of {questions.length}
              </p>
              <p className="text-6xl">{currentQuestion.emoji}</p>
              <div className="flex w-full flex-col gap-3">
                {currentQuestion.options.map((option, index) => (
                  <motion.button
                    key={option}
                    type="button"
                    whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                    onClick={() => handleAnswer(index)}
                    className="w-full rounded-md border border-white/20 bg-white/10 px-6 py-3 text-white transition hover:border-stargold hover:bg-white/15"
                  >
                    {option}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {phase === "reward" && (
            <motion.div
              key="reward"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5 }}
              className="mt-10 flex w-full max-w-sm flex-col items-center gap-6"
            >
              <p className="max-w-xs text-sm leading-7 text-white/60">
                Three for three. Pick your reward.
              </p>
              <div className="flex w-full flex-col gap-3">
                {options.map((option, index) => (
                  <motion.button
                    key={option.id}
                    type="button"
                    whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                    onClick={() => handleReward(index)}
                    className="w-full rounded-md border border-white/20 bg-white/10 px-6 py-4 text-white transition hover:border-stargold hover:bg-white/15"
                  >
                    {option.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {phase === "result" && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-10 w-full max-w-md"
            >
              <GlassCard className="p-8">
                <div className="mx-auto h-48 w-48 overflow-hidden rounded-full border-2 border-stargold/70 shadow-gold">
                  <Image
                    src={photo}
                    alt="A funny photo of me"
                    width={400}
                    height={400}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 font-display text-2xl leading-9 text-white sm:text-3xl">
                  {resultVariant === "direct" ? directChoiceMessage : redirectMessage}
                </p>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}