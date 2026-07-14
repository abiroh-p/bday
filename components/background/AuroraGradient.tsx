export function AuroraGradient() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-70" aria-hidden>
      <div className="absolute left-[-10%] top-[18%] h-72 w-[70vw] rotate-[-8deg] rounded-full bg-gradient-to-r from-plum/20 via-roseglow/15 to-moonblue/20 blur-3xl animate-drift" />
      <div className="absolute bottom-[-8%] right-[-8%] h-80 w-[55vw] rounded-full bg-gradient-to-r from-stargold/10 via-roseglow/10 to-lavender/20 blur-3xl animate-drift" />
    </div>
  );
}
