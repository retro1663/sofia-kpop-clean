import music from "@/assets/music.mp3";
import { useEffect, useRef, useState } from "react";

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

 useEffect(() => {
     if (!audioRef.current) return;
     audioRef.current.volume = 0.4;
   }, []);
  const toggle = () => {
    const a = audioRef.current;

    if (!a) return;

    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  };
   useEffect(() => {
     const startMusic = () => {
       const a = audioRef.current;

       if (!a) return;

       a.volume = 0.4;

       a.play()
         .then(() => {
           setPlaying(true);
         })
         .catch((err) => {
           console.log(err);
         });

       window.removeEventListener("click", startMusic);
     };

     window.addEventListener("click", startMusic);

     return () => {
       window.removeEventListener("click", startMusic);
     };
   }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3">
      <audio
        ref={audioRef}
        loop
        preload="none"
        src={music}
      />
      <div className="glass rounded-full pl-4 pr-2 py-2 flex items-center gap-3 shadow-neon">
        <div className="hidden sm:flex items-end gap-[2px] h-5">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-[3px] rounded-sm bg-gradient-to-t from-neon-violet to-neon-pink"
              style={{
                height: playing ? `${30 + Math.sin(i) * 40}%` : "20%",
                animation: playing
                  ? `eq 0.${6 + i}s ease-in-out ${i * 0.1}s infinite alternate`
                  : "none",
              }}
            />
          ))}
        </div>
        <span className="text-[10px] tracking-[0.3em] text-neon-cyan font-korean uppercase">
          {playing ? "K-POP ♪" : "MUTE"}
        </span>
        <button
          onClick={toggle}
          aria-label={playing ? "Pausar música" : "Reproducir música"}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-pink to-neon-violet flex items-center justify-center text-primary-foreground hover:scale-110 transition-transform"
        >
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      </div>
      <style>{`
        @keyframes eq {
          0% { height: 15%; }
          100% { height: 90%; }
        }
      `}</style>
    </div>
  );
}
