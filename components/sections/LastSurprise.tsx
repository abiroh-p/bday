"use client";

import { useState } from "react";
import { StarFormation } from "@/components/effects/StarFormation";
import { useConstellationProgress } from "@/lib/constellation-progress";
import { GlowButton } from "@/components/ui/GlowButton";
import { resolveFinaleLine, siteContent } from "@/lib/content";

export function LastSurprise() {
  const progress = useConstellationProgress();
  const [active, setActive] = useState(false);

  return (
    <section id="surprise" className="cinematic-section grid place-items-center" data-scene>
      <div className="section-shell text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Finale</p>
        <h2 className="mt-4 font-display text-5xl text-white sm:text-7xl">One last surprise</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-white/72">
          The sky has been saving one more message.
        </p>
        <div className="mt-10">
          <GlowButton onClick={() => setActive(true)}>One Last Surprise</GlowButton>
        </div>
      </div>
      <StarFormation
        key={active ? "constellation-open" : "constellation-waiting"}
        active={active}
        line1={resolveFinaleLine(siteContent.finale.line1)}
        line2={resolveFinaleLine(siteContent.finale.line2)}
      />
    </section>
  );
}
