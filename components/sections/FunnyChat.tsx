"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FiCheck } from "react-icons/fi";
import { GlassCard } from "@/components/ui/GlassCard";
import { siteContent } from "@/lib/content";

export function FunnyChat() {
  return (
    <section id="chat" className="cinematic-section" data-scene>
      <div className="section-shell max-w-3xl">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Scene 05</p>
        <h2 className="mt-4 font-display text-5xl text-white sm:text-7xl">The conversations we still laugh about</h2>
        <GlassCard className="mt-12 overflow-hidden">
          <div className="border-b border-white/10 bg-white/10 px-5 py-4">
            <p className="font-semibold text-white">{siteContent.recipientName}</p>
            <p className="text-xs text-white/55">online under the stars</p>
          </div>
          <div className="space-y-4 p-5">
            {siteContent.chatMessages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.18 }}
                className={`flex ${message.sender === "you" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`relative max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.sender === "you" ? "bg-moonblue/25 text-white" : "bg-white/10 text-white/86"
                  }`}
                >
                  {message.type === "text" && <p>{message.text}</p>}
                  {message.type === "image" && message.image && (
                    <Image src={message.image} alt={message.text ?? "Chat image"} width={360} height={260} className="rounded-lg" />
                  )}
                  {message.type === "voice" && (
                    <div className="flex items-center gap-3">
                      <span className="grid size-8 place-items-center rounded-full bg-white/15">▶</span>
                      <span className="flex items-end gap-1">
                        {[10, 18, 26, 14, 22, 30, 16].map((height) => (
                          <span key={height} className="w-1 rounded-full bg-white/70" style={{ height }} />
                        ))}
                      </span>
                      <span>{message.voiceDurationSeconds}s</span>
                    </div>
                  )}
                  <div className="mt-1 flex items-center justify-end gap-1 text-[11px] text-white/50">
                    <span>{message.timestamp}</span>
                    {message.sender === "you" && <FiCheck aria-hidden />}
                  </div>
                  {message.reaction && (
                    <span className="absolute -bottom-4 right-3 rounded-full bg-white px-2 py-0.5 text-xs text-midnight">
                      {message.reaction}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
            <div className="flex items-center gap-1 text-white/45">
              <span className="size-2 rounded-full bg-white/45 animate-pulse" />
              <span className="size-2 rounded-full bg-white/45 animate-pulse delay-150" />
              <span className="size-2 rounded-full bg-white/45 animate-pulse delay-300" />
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
