"use client";

import { motion } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";
import { GlowButton } from "@/components/ui/GlowButton";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { siteContent } from "@/lib/content";
import { scrollToSection } from "@/lib/utils";

export function IntroSection() {
  const begin = () => {
    window.dispatchEvent(new Event("birthday:start-audio"));
    scrollToSection("memories");
  };

  return (
    <section id="intro" className="cinematic-section grid place-items-center">
      <div className="section-shell text-center">
        <TypewriterText lines={siteContent.introLines} />
        <motion.h1
          initial={{ opacity: 0, y: 28, filter: "blur(18px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 3.2, duration: 1.2, ease: "easeOut" }}
          className="mt-6 font-display text-6xl leading-none text-white drop-shadow-[0_0_34px_rgba(249,168,212,0.45)] sm:text-8xl"
        >
          Happy Birthday, {siteContent.recipientName}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.1, duration: 0.8 }}
          className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/75 sm:text-lg"
        >
          {siteContent.birthdayDate} under a sky full of tiny impossible wishes.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.6, duration: 0.7 }}
          className="mt-10"
        >
          <GlowButton onClick={begin}>
            <span className="inline-flex items-center gap-2">
              Begin Our Journey <FiArrowDown aria-hidden />
            </span>
          </GlowButton>
        </motion.div>
      </div>
    </section>
  );
}
