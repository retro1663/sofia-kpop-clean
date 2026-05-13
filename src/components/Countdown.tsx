import { useEffect, useState } from "react";

const TARGET = new Date("2026-06-20T19:00:00").getTime();

function diff() {
  const now = Date.now();
  const d = Math.max(0, TARGET - now);
  return {
    days: Math.floor(d / 86400000),
    hours: Math.floor((d / 3600000) % 24),
    minutes: Math.floor((d / 60000) % 60),
    seconds: Math.floor((d / 1000) % 60),
  };
}

export function Countdown() {
  const [t, setT] = useState(diff());
  useEffect(() => {
    const i = setInterval(() => setT(diff()), 1000);
    return () => clearInterval(i);
  }, []);

  const items = [
    { label: "DÍAS", value: t.days },
    { label: "HORAS", value: t.hours },
    { label: "MIN", value: t.minutes },
    { label: "SEG", value: t.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-5 w-full max-w-2xl mx-auto">
      {items.map((it, i) => (
        <div
          key={it.label}
          className="glass rounded-2xl p-3 sm:p-5 text-center relative overflow-hidden group animate-fade-up"
          style={{ animationDelay: `${i * 0.15}s` }}
        >
          <div className="absolute inset-0 bg-aurora opacity-30 group-hover:opacity-60 transition-opacity" />
          <div className="absolute inset-0 animate-shimmer pointer-events-none" />
          <div
            key={it.value}
            className="relative font-display text-3xl sm:text-5xl md:text-6xl font-bold text-gradient text-glow tabular-nums"
            style={{ animation: "fade-up 0.4s ease-out" }}
          >
            {String(it.value).padStart(2, "0")}
          </div>
          <div className="relative text-[10px] sm:text-xs tracking-[0.3em] mt-2 text-neon-cyan">
            {it.label}
          </div>
        </div>
      ))}
    </div>
  );
}
