"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GlassCard } from "@/components/ui/GlassCard";
import { siteContent } from "@/lib/content";

export function JourneyTimeline() {
  return (
    <section id="journey" className="cinematic-section" data-scene>
      <div className="section-shell">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Scene 02</p>
        <h2 className="mt-4 font-display text-5xl text-white sm:text-7xl">Our journey</h2>
        <div className="relative mt-16">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-transparent via-white/30 to-transparent md:left-1/2" />
          <div className="space-y-10">
            {siteContent.timeline.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className={`relative pl-12 md:grid md:grid-cols-2 md:gap-12 md:pl-0 ${index % 2 === 0 ? "" : "md:[&>div]:col-start-2"}`}
              >
                <span className="absolute left-2 top-8 size-5 rounded-full border-2 border-stargold bg-midnight shadow-gold md:left-[calc(50%-0.625rem)]" />
                <GlassCard className="overflow-hidden p-4">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={700}
                    height={460}
                    className="aspect-[16/10] w-full rounded-md object-cover"
                  />
                  <div className="p-2">
                    <p className="mt-3 text-sm text-stargold">{item.date}</p>
                    <h3 className="mt-2 font-display text-3xl text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-white/72">{item.description}</p>
                  </div>
                </GlassCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
