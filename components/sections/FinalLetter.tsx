"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/lib/content";

export function FinalLetter() {
  return (
    <section id="letter" className="cinematic-section" data-scene>
      <div className="section-shell max-w-3xl">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Scene 09</p>
        <motion.article
          initial={{ rotateX: 18, opacity: 0, y: 40 }}
          whileInView={{ rotateX: 0, opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mt-8 rounded-lg bg-[#fff8eb] p-8 text-midnight shadow-2xl sm:p-12"
        >
          <h2 className="font-display text-5xl">A letter for you</h2>
          <div className="mt-8 space-y-6 whitespace-pre-line font-display text-3xl leading-10">
            {siteContent.letter.body}
          </div>
          <p className="mt-10 text-right font-display text-4xl">{siteContent.letter.signature}</p>
        </motion.article>
      </div>
    </section>
  );
}
