import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import warriors from "@/assets/warriors.png";
import { Countdown } from "@/components/Countdown";
import { Sparkles } from "@/components/Sparkles";
import { Rune } from "@/components/Rune";
import { Intro } from "@/components/Intro";
import { MusicPlayer } from "@/components/MusicPlayer";
import { CursorTrail } from "@/components/CursorTrail";
import { MapSection } from "@/components/MapSection";
import { GiftRegistry } from "@/components/GiftRegistry";

export const Route = createFileRoute("/")({
  component: Invitation,
  head: () => ({
    meta: [
      { title: "Sofía cumple 15 · Invitación K-Pop Warriors" },
      { name: "description", content: "Una noche épica de magia, música y guerreras. 20 de Junio, 19:00 hrs." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=Outfit:wght@300;400;600&family=Black+Han+Sans&display=swap",
      },
    ],
  }),
});

function Invitation() {
  const [scrollY, setScrollY] = useState(0);
  const [introDone, setIntroDone] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="relative min-h-screen bg-background bg-aurora overflow-hidden">
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}
      <CursorTrail />
      <MusicPlayer />
      <Sparkles count={60} />

      {/* Floating runes background */}
      <div
        className="pointer-events-none absolute -top-20 -left-20 text-neon-violet opacity-30 animate-rune"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      >
        <Rune size={400} />
      </div>
      <div
        className="pointer-events-none absolute top-[40%] -right-32 text-neon-pink opacity-25 animate-rune-reverse"
        style={{ transform: `translateY(${-scrollY * 0.15}px)` }}
      >
        <Rune size={500} />
      </div>

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16 z-10">
        <div className="text-center mb-6 animate-fade-up">
          <div className="font-korean text-neon-cyan text-glow text-xl sm:text-2xl tracking-widest mb-3">
            ✦ 생일 초대장 ✦
          </div>
          <div className="text-xs sm:text-sm tracking-[0.5em] text-muted-foreground uppercase">
            Estás invitad@ a una noche épica
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <div className="absolute inset-0 bg-aurora blur-3xl opacity-70 animate-pulse-glow" />
          <h1 className="relative font-display font-black text-6xl sm:text-8xl md:text-9xl text-center leading-none">
            <span className="block text-gradient text-glow">SOFÍA</span>
            <span className="block text-2xl sm:text-4xl md:text-5xl font-light text-neon-cyan tracking-[0.4em] mt-4">
              13 años
            </span>
          </h1>
        </div>

        <div className="relative mt-10 animate-fade-up" style={{ animationDelay: "0.6s" }}>
          <div className="relative w-72 sm:w-96 aspect-[4/5] rounded-3xl overflow-hidden shadow-neon">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
            <img
              src={warriors}
              alt="K-pop warriors"
              width={1280}
              height={1600}
              className="w-full h-full object-cover animate-float"
            />
            <div className="absolute inset-0 ring-1 ring-neon-pink/50 rounded-3xl z-20" />
          </div>
          <div className="absolute -inset-4 border border-neon-pink/30 rounded-3xl animate-pulse-glow" />
        </div>

        <p className="mt-10 max-w-md text-center text-muted-foreground text-sm sm:text-base animate-fade-up" style={{ animationDelay: "0.9s" }}>
          Únete a la batalla. Canta, baila y libera tu aura.
          <br />Solo las verdaderas guerreras pueden asistir.
        </p>

        <div className="mt-12 text-neon-cyan text-xs tracking-[0.4em] animate-pulse">
          ↓ DESLIZA ↓
        </div>
      </section>

      {/* COUNTDOWN */}
      <section className="relative px-4 py-20 z-10">
        <div className="text-center mb-10 animate-fade-up">
          <div className="font-korean text-neon-pink text-glow text-lg tracking-widest">카운트다운</div>
          <h2 className="font-display text-4xl sm:text-5xl text-gradient mt-2">La cuenta regresiva</h2>
          <p className="text-muted-foreground mt-3 text-sm">Tiempo restante para la invocación</p>
        </div>
        <Countdown />
      </section>

      {/* DETAILS */}
      <section className="relative px-4 py-20 z-10">
        <div className="max-w-3xl mx-auto grid sm:grid-cols-3 gap-5">
          {[
            { kr: "날짜", title: "Fecha", value: "Sábado", sub: "20 de Junio, 2026" },
            { kr: "시간", title: "Hora", value: "19:00", sub: "Llegadas 18:30" },
            { kr: "장소", title: "Lugar", value: "Salón Aurora", sub: "Ica - Peru" },
          ].map((d, i) => (
            <div
              key={d.title}
              className="glass rounded-2xl p-6 text-center relative overflow-hidden group animate-fade-up hover:scale-105 transition-transform"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="absolute inset-0 bg-aurora opacity-20 group-hover:opacity-50 transition-opacity" />
              <div className="relative">
                <div className="font-korean text-neon-cyan text-glow text-sm tracking-widest mb-2">{d.kr}</div>
                <div className="text-xs tracking-[0.3em] text-muted-foreground uppercase">{d.title}</div>
                <div className="font-display text-2xl sm:text-3xl text-gradient mt-3 font-bold">{d.value}</div>
                <div className="text-sm text-foreground/80 mt-1">{d.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DRESS CODE & RULES */}
      <section className="relative px-4 py-20 z-10">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="glass rounded-3xl p-8 animate-fade-up relative overflow-hidden">
            <div className="absolute -top-10 -right-10 text-neon-pink opacity-20 animate-rune">
              <Rune size={200} />
            </div>
            <div className="font-korean text-neon-pink text-glow text-sm tracking-widest">드레스 코드</div>
            <h3 className="font-display text-3xl text-gradient mt-2 mb-4">Dress Code</h3>
            <ul className="space-y-3 text-foreground/90 relative">
              <li className="flex gap-3"><span className="text-neon-cyan">✦</span> Estética guerrera K-pop</li>
              <li className="flex gap-3"><span className="text-neon-cyan">✦</span> Neón, holográfico, brillos</li>
              <li className="flex gap-3"><span className="text-neon-cyan">✦</span> Negro, rosa, violeta</li>
              <li className="flex gap-3"><span className="text-neon-cyan">✦</span> Aura propia obligatoria</li>
            </ul>
          </div>

          <div className="glass rounded-3xl p-8 animate-fade-up relative overflow-hidden" style={{ animationDelay: "0.2s" }}>
            <div className="absolute -bottom-10 -left-10 text-neon-violet opacity-20 animate-rune-reverse">
              <Rune size={200} />
            </div>
            <div className="font-korean text-neon-violet text-glow text-sm tracking-widest">디테일</div>
            <h3 className="font-display text-3xl text-gradient mt-2 mb-4">La noche</h3>
            <ul className="space-y-3 text-foreground/90 relative">
              <li className="flex gap-3"><span className="text-neon-pink">★</span> Cabina foto holográfica</li>
              <li className="flex gap-3"><span className="text-neon-pink">★</span> Set DJ K-pop en vivo</li>
              <li className="flex gap-3"><span className="text-neon-pink">★</span> Karaoke + batalla de baile</li>
              <li className="flex gap-3"><span className="text-neon-pink">★</span> Pastel de invocación a media noche</li>
            </ul>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="relative px-4 py-20 z-10">
        <div className="text-center mb-10 animate-fade-up">
          <div className="font-korean text-neon-cyan text-glow text-lg tracking-widest">지도</div>
          <h2 className="font-display text-4xl sm:text-5xl text-gradient mt-2">Encuentra el portal</h2>
          <p className="text-muted-foreground mt-3 text-sm">El lugar donde todo comienza</p>
        </div>
        <MapSection />
      </section>

      {/* GIFTS */}
      <section className="relative px-4 py-20 z-10">
        <div className="text-center mb-10 animate-fade-up">
          <div className="font-korean text-neon-pink text-glow text-lg tracking-widest">선물</div>
          <h2 className="font-display text-4xl sm:text-5xl text-gradient mt-2">Mesa de regalos</h2>
          <p className="text-muted-foreground mt-3 text-sm">Tu presencia es el mejor regalo · Si deseas obsequiar</p>
        </div>
        <GiftRegistry />
      </section>

      {/* RSVP */}
      <section className="relative px-4 py-20 z-10">
        <div className="max-w-xl mx-auto glass rounded-3xl p-10 text-center relative overflow-hidden animate-fade-up">
          <div className="absolute inset-0 bg-aurora opacity-30" />
          <div className="absolute inset-0 animate-shimmer" />
          <div className="relative">
            <div className="font-korean text-neon-cyan text-glow tracking-widest mb-2">참석 확인</div>
            <h3 className="font-display text-4xl text-gradient mb-4">Confirma tu lugar</h3>
            <p className="text-muted-foreground text-sm mb-6">
              Antes del 10 de Junio · Lugares limitados a verdaderas Hunters
            </p>
            <a
              href="https://wa.me/5215555555555?text=Confirmo%20mi%20asistencia%20al%2015%20de%20Sof%C3%ADa%20%E2%9C%A6"
              className="inline-block relative group"
            >
              <div className="absolute inset-0 bg-aurora blur-xl opacity-70 group-hover:opacity-100 transition-opacity" />
              <span className="relative inline-block px-10 py-4 rounded-full bg-gradient-to-r from-neon-pink via-neon-violet to-neon-cyan text-primary-foreground font-display font-bold tracking-[0.2em] text-sm uppercase shadow-neon hover:scale-105 transition-transform">
                Confirmar Asistencia
              </span>
            </a>
            <p className="text-xs text-muted-foreground mt-6 tracking-widest">SOFÍA · +51 999 999 999</p>
          </div>
        </div>
      </section>

      <footer className="relative z-10 text-center py-10 text-xs text-muted-foreground tracking-[0.3em]">
        <div className="font-korean text-neon-pink text-glow text-base mb-2">✦ 영원히 ✦</div>
        SOFÍA · XIII · 2026
      </footer>
    </main>
  );
}
