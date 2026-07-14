"use client";

import { useEffect, useState } from "react";

export function GlowCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const update = (event: PointerEvent) => setPosition({ x: event.clientX, y: event.clientY });
    window.addEventListener("pointermove", update);
    return () => window.removeEventListener("pointermove", update);
  }, []);

  return (
    <div
      className="fine-cursor pointer-events-none fixed z-[70] size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-roseglow/10 shadow-[0_0_28px_rgba(249,168,212,0.55)] backdrop-blur-sm"
      style={{ left: position.x, top: position.y }}
      aria-hidden
    />
  );
}
