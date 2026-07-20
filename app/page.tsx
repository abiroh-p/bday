"use client";

import dynamic from "next/dynamic";
import { BirthdayCake } from "@/components/sections/BirthdayCake";
import { FinalLetter } from "@/components/sections/FinalLetter";
import { FunnyChat } from "@/components/sections/FunnyChat";
import { IntroSection } from "@/components/sections/IntroSection";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { LastSurprise } from "@/components/sections/LastSurprise";
import { RewardChoice } from "@/components/sections/RewardChoice";
import { MemoryBalloons } from "@/components/sections/MemoryBalloons";
import { MemoryWall } from "@/components/sections/MemoryWall";
import { ReasonsFlipCards } from "@/components/sections/ReasonsFlipCards";
import { useLenis } from "@/hooks/useLenis";
import { useScrollTrigger } from "@/hooks/useScrollTrigger";

const WishConstellation = dynamic(
  () => import("@/components/sections/WishConstellation").then((mod) => mod.WishConstellation),
  { ssr: false },
);

export default function Page() {
  useLenis();
  useScrollTrigger();

  return (
    <main>
      <IntroSection />
      <MemoryBalloons />
      <JourneyTimeline />
      <MemoryWall />
      <ReasonsFlipCards />
      <FunnyChat />
      <WishConstellation />
      <RewardChoice />
      <BirthdayCake />
      <FinalLetter />
      <LastSurprise />
    </main>
  );
}
