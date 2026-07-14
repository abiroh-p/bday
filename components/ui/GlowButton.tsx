"use client";

import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlowButtonProps = HTMLMotionProps<"button"> & {
  children: ReactNode;
};

export function GlowButton({ children, className, ...props }: GlowButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.035, boxShadow: "0 0 44px rgba(249, 168, 212, 0.45)" }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "group relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white shadow-glow backdrop-blur-xl transition-colors hover:bg-white/15",
        className,
      )}
      {...props}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative">{children}</span>
    </motion.button>
  );
}
