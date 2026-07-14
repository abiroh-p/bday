"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { siteContent } from "@/lib/content";

export function FloatingQuotes() {
  return (
    <section id="quotes" className="cinematic-section" data-scene>
      <div className="section-shell">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Scene 07</p>
        <h2 className="mt-4 font-display text-5xl text-white sm:text-7xl">Little lines for a luminous heart</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {siteContent.quotes.map((quote, index) => (
            <GlassCard key={`${quote}-${index}`} className="animate-float p-7">
              <p className="font-display text-3xl leading-10 text-white">“{quote}”</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
