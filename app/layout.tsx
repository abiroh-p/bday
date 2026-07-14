import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AuroraGradient } from "@/components/background/AuroraGradient";
import { FloatingParticles } from "@/components/background/FloatingParticles";
import { NightSky } from "@/components/background/NightSky";
import { GlowCursor } from "@/components/cursor/GlowCursor";
import { StarLoaderGate } from "@/components/loader/StarLoader";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { siteContent } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  title: `Under the Stars | Happy Birthday ${siteContent.recipientName}`,
  description: "A cinematic interactive birthday experience beneath a magical night sky.",
  openGraph: {
    title: `Happy Birthday ${siteContent.recipientName}`,
    description: "A cinematic interactive birthday experience beneath a magical night sky.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <NightSky />
        <AuroraGradient />
        <FloatingParticles />
        <GlowCursor />
        <SoundToggle />
        <StarLoaderGate>{children}</StarLoaderGate>
      </body>
    </html>
  );
}
