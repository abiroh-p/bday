"use client";

export function Fireworks({ active }: { active: boolean }) {
  if (!active) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {["left-1/4 top-1/4", "right-1/4 top-1/3", "left-1/2 top-1/5"].map((position) => (
        <span
          key={position}
          className={`absolute ${position} size-3 rounded-full bg-stargold shadow-[0_0_50px_rgba(250,204,21,0.9)] animate-ping`}
        />
      ))}
    </div>
  );
}
