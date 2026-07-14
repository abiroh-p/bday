"use client";

import { motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

export function StarLoader() {
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-midnight">
      <div className="relative size-48">
        {Array.from({ length: 28 }, (_, index) => (
          <span
            key={index}
            className="absolute size-1 rounded-full bg-white animate-twinkle"
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 53) % 100}%`,
              animationDelay: `${index * 0.09}s`,
            }}
          />
        ))}
        <div className="absolute inset-12 rounded-full border border-white/15 shadow-glow" />
      </div>
    </div>
  );
}

export function StarLoaderGate({ children }: { children: ReactNode }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {children}
      {!loaded && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 0.85, duration: 0.7, ease: "easeInOut" }}
          className="fixed inset-0 z-[80]"
          aria-hidden
        >
          <StarLoader />
          <motion.span
            initial={{ y: "-20vh", x: "20vw", opacity: 0 }}
            animate={{ y: "120vh", x: "-16vw", opacity: [0, 1, 0] }}
            transition={{ duration: 1.2, ease: "easeIn" }}
            className="fixed left-1/2 top-0 h-24 w-px rotate-45 bg-gradient-to-b from-white via-stargold to-transparent shadow-gold"
          />
        </motion.div>
      )}
    </>
  );
}
