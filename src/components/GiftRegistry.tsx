const gifts = [
  { kr: "선물", title: "Sobre", desc: "Lluvia de sobres bienvenida en la entrada", icon: "💌" },
  { kr: "전송", title: "Transferencia", desc: "CUENTA DDDD DDD DDF2", icon: "💳" },
  { kr: "선물 목록", title: "Mesa de regalos", desc: "ROPA ", icon: "🎁" },
];

export function GiftRegistry() {
  return (
    <div className="max-w-4xl mx-auto grid sm:grid-cols-3 gap-5">
      {gifts.map((g, i) => (
        <div
          key={g.title}
          className="glass rounded-2xl p-6 text-center relative overflow-hidden group animate-fade-up hover:-translate-y-2 transition-transform"
          style={{ animationDelay: `${i * 0.15}s` }}
        >
          <div className="absolute inset-0 bg-aurora opacity-20 group-hover:opacity-50 transition-opacity" />
          <div className="relative">
            <div className="text-5xl mb-3 animate-float" style={{ animationDelay: `${i * 0.3}s` }}>
              {g.icon}
            </div>
            <div className="font-korean text-neon-pink text-glow text-xs tracking-widest">{g.kr}</div>
            <div className="font-display text-xl text-gradient font-bold mt-1">{g.title}</div>
            <div className="text-xs text-foreground/80 mt-2">{g.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
