import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";

export default function FocoCompleta() {
  const navigate = useNavigate();
  const location = useLocation();
  const [state] = useAppStore();

  // Load completed parameters
  const passedState = location.state as { minutes: number; titulo: string } | null;
  const minutes = passedState?.minutes || 45;
  const sessionName = passedState?.titulo || "Sessão";

  // Particle generator list for visual celebration
  const [particles, setParticles] = useState<{ x: number; y: number; tx: number; ty: number; color: string; delay: number }[]>([]);

  useEffect(() => {
    // Generate beautiful random confetti explosions
    const colors = ["#C0392B", "#F1C40F", "#2980B9", "#00F5D4", "#ffb955"];
    const generated = Array.from({ length: 24 }).map(() => {
      const angle = Math.random() * Math.PI * 2;
      const velocity = 60 + Math.random() * 120;
      return {
        x: 50, // Center
        y: 45, // Center
        tx: Math.cos(angle) * velocity,
        ty: Math.sin(angle) * velocity,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.4,
      };
    });
    setParticles(generated);
  }, []);

  return (
    <div className="flex-1 flex flex-col justify-between py-10 px-6 bg-[#0B1210] relative min-h-screen text-[#dde4e0] overflow-hidden select-none">
      
      {/* Background glow and sacred structures */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vh] bg-[radial-gradient(circle,rgba(58,130,212,0.12)_0%,transparent_70%)] rounded-full blur-[80px]" />
        <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMTgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIwLjUiLz48L3N2Zz4=')] bg-repeat" />
      </div>

      {/* Confetti Celebration Particles */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {particles.map((p, idx) => (
          <div
            key={idx}
            className="absolute w-2 h-2 rounded-full opacity-0"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              backgroundColor: p.color,
              boxShadow: `0 0 10px ${p.color}`,
              animation: `explode 3s ease-out forwards`,
              animationDelay: `${p.delay}s`,
              "--tx": `${p.tx}px`,
              "--ty": `${p.ty}px`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Main Column */}
      <main className="flex-1 flex flex-col items-center justify-center gap-6 z-10 relative max-w-sm mx-auto w-full">
        {/* +45 XP Header */}
        <div className="text-center">
          <h1 className="font-display font-extrabold text-[44px] text-lumi leading-none tracking-tight" style={{ textShadow: "0 0 20px rgba(0, 245, 212, 0.5)" }}>
            +45 XP
          </h1>
        </div>

        {/* Center: Glowing Hexagonal Crystal */}
        <div className="flex flex-col items-center gap-2 my-2">
          {/* Hexagon style crystal */}
          <div 
            className="w-20 h-20 bg-gradient-to-br from-[#3A82D4] to-[#00f5d4] shadow-[0_0_35px_rgba(58,130,212,0.6)] animate-[pulse_4s_ease-in-out_infinite]"
            style={{
              clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            }}
          />
          <span className="font-sans text-[10px] font-bold text-oceano tracking-widest uppercase opacity-80 mt-1">
            CRISTAL OCEANO
          </span>
        </div>

        {/* Subtitle */}
        <div className="text-center">
          <h2 className="font-display font-bold text-xl text-white">
            Sessão concluída com sucesso!
          </h2>
          <p className="text-xs text-on-surface-variant font-medium mt-1">
            Seu tempo de {sessionName} foi gravado.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 w-full">
          <div className="glass-panel py-3 flex flex-col items-center justify-center text-center">
            <span className="font-mono text-2xl font-light text-primary">{minutes}</span>
            <span className="font-sans text-[10px] text-on-surface-variant mt-0.5">min</span>
          </div>
          <div className="glass-panel py-3 flex flex-col items-center justify-center text-center">
            <span className="font-mono text-2xl font-light text-sonhos">1</span>
            <span className="font-sans text-[10px] text-on-surface-variant mt-0.5">ciclo</span>
          </div>
          <div className="glass-panel py-3 flex flex-col items-center justify-center text-center">
            <span className="font-mono text-2xl font-light text-[#4AE060]">40Hz</span>
            <span className="font-sans text-[10px] text-on-surface-variant mt-0.5">Gamma</span>
          </div>
        </div>

        {/* Lumi Insight Card */}
        <div className="glass-panel p-4.5 rounded-xl w-full flex items-start gap-4 relative overflow-hidden border border-lumi/15 leading-relaxed text-left">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-lumi shadow-[0_0_10px_#00f5d4]" />
          {/* Small pulsing orb icon */}
          <div className="w-4.5 h-4.5 rounded-full bg-lumi shadow-[0_0_10px_rgba(0,245,212,0.8)] animate-breath flex-shrink-0 mt-0.5" />
          <p className="font-sans text-xs italic text-on-surface-variant/90 leading-relaxed">
            "Cada minuto de foco é um tijolo sagrado na construção consciente do seu melhor eu, {state.userName.split(" ")[0]}."
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col w-full gap-3.5 mt-2">
          <button
            onClick={() => navigate("/voce")}
            className="py-4 w-full rounded-full cursor-pointer bg-void border border-lumi text-lumi font-display font-bold text-sm tracking-wide shadow-[0_0_20px_rgba(0,245,212,0.30)] flex items-center justify-center transition-all active:scale-95 hover:bg-lumi/5"
          >
            Ver Progresso (Você)
          </button>
          
          <button
            onClick={() => navigate("/foco")}
            className="py-4 w-full rounded-full cursor-pointer bg-white/5 border border-white/10 text-white font-display font-bold text-sm hover:bg-white/10 transition-all active:scale-95"
          >
            Iniciar Outra Sessão
          </button>
        </div>

      </main>

      {/* Styled animation keyframes locally */}
      <style>{`
        @keyframes explode {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
