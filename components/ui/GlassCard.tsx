import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function GlassCard({ children, className, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-white/15 bg-white/[0.075] shadow-glow backdrop-blur-xl",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
