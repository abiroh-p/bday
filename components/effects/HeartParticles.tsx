"use client";

export function HeartParticles({ active }: { active: boolean }) {
  if (!active) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden>
      <div className="text-7xl text-roseglow opacity-80 animate-[heartBeat_1.4s_ease-in-out_3]">♡</div>
    </div>
  );
}
