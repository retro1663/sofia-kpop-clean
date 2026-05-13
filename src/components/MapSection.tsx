import { Rune } from "./Rune";

export function MapSection() {
  const address = "Ica, Ciudad";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  return (
    <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
      <div className="glass rounded-3xl p-6 animate-fade-up relative overflow-hidden">
        <div className="absolute -top-10 -right-10 text-neon-cyan opacity-20 animate-rune">
          <Rune size={200} />
        </div>
        <div className="font-korean text-neon-cyan text-glow text-sm tracking-widest">위치</div>
        <h3 className="font-display text-3xl text-gradient mt-2 mb-4">El Portal</h3>
        <p className="text-foreground/90 text-sm mb-2">Salon Aurora</p>
        <p className="text-muted-foreground text-sm mb-6">{address}</p>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-neon-cyan to-neon-violet text-primary-foreground font-display font-bold text-sm tracking-widest hover:scale-105 transition-transform shadow-neon"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
          </svg>
          CÓMO LLEGAR
        </a>
      </div>

      <div className="glass rounded-3xl overflow-hidden animate-fade-up relative aspect-video md:aspect-auto md:min-h-[260px]" style={{ animationDelay: "0.15s" }}>
        <iframe
          src={embedUrl}
          loading="lazy"
          className="w-full h-full border-0"
          style={{ filter: "invert(0.9) hue-rotate(180deg) saturate(1.2)" }}
          title="Ubicación del evento"
        />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-neon-pink/40 rounded-3xl" />
      </div>
    </div>
  );
}
