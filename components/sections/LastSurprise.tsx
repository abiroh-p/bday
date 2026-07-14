"use client";

import { useState } from "react";
import { SunriseFinale } from "@/components/effects/SunriseFinale";
import { GlowButton } from "@/components/ui/GlowButton";
import { resolveFinaleLine, siteContent } from "@/lib/content";

export function LastSurprise() {
  const [active, setActive] = useState(false);

  const sunriseLines = siteContent.finale.sunriseLines.map(resolveFinaleLine);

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
      <SunriseFinale
        active={active}
        preShootingLines={siteContent.finale.preShootingLines}
        sunriseLines={sunriseLines}
        airplaneLine={siteContent.finale.airplaneLine}
        hiddenMessage={siteContent.finale.hiddenMessage}
      />
    </section>
  );
}
