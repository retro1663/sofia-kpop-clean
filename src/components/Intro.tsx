import { useEffect, useState } from "react";
import { Rune } from "./Rune";

export function Intro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 800);
    const t2 = setTimeout(() => setPhase(2), 2200);
    const t3 = setTimeout(() => setPhase(3), 3400);
    const t4 = setTimeout(() => onDone(), 4200);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, [onDone]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-background flex items-center justify-center overflow-hidden"
      style={{
        opacity: phase >= 3 ? 0 : 1,
        transition: "opacity 0.8s ease-out",
        pointerEvents: phase >= 3 ? "none" : "auto",
      }}
    >
      <div className="absolute inset-0 bg-aurora opacity-50" />

      <div
        className="absolute text-neon-pink animate-rune"
        style={{
          opacity: phase >= 1 ? 0.8 : 0,
          transform: `scale(${phase >= 1 ? 1 : 0.3})`,
          transition: "all 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <Rune size={500} />
      </div>
      <div
        className="absolute text-neon-cyan animate-rune-reverse"
        style={{
          opacity: phase >= 1 ? 0.6 : 0,
          transform: `scale(${phase >= 1 ? 0.7 : 0.2})`,
          transition: "all 1.4s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <Rune size={500} />
      </div>

      <div
        className="relative text-center"
        style={{
          opacity: phase >= 2 ? 1 : 0,
          transform: `translateY(${phase >= 2 ? 0 : 30}px) scale(${phase >= 2 ? 1 : 0.9})`,
          transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div className="font-korean text-neon-cyan text-glow text-2xl tracking-[0.4em] mb-4 animate-pulse">
          ✦ 헌트릭스 ✦
        </div>
        <div className="font-display text-gradient text-glow text-5xl sm:text-7xl font-black">
          INVOCANDO
        </div>
        <div className="text-xs tracking-[0.6em] text-neon-pink mt-4 uppercase">
          La invitación
        </div>
      </div>
    </div>
  );
}
