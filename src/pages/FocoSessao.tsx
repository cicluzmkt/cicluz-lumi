import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";

export default function FocoSessao() {
  const location = useLocation();
  const navigate = useNavigate();
  const [, store] = useAppStore();

  // Load state parameters or use healthy default values
  const passedState = location.state as { titulo: string; minutes?: number; minutos?: number } | null;
  const sessionTitle = passedState?.titulo || "Foco Criativo";
  const initialMinutes = passedState?.minutes ?? passedState?.minutos ?? 45;

  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);
  const [isRunning, setIsRunning] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleCompleteSession();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const handleCompleteSession = () => {
    // Add 45 XP and redirect
    store.addXP(45);
    // Update streak counter as habit feedback
    store.updateState({ streak: store.getState().streak + 1 });
    navigate("/foco/completa", { state: { minutes: initialMinutes, titulo: sessionTitle } });
  };

  const handlePauseToggle = () => {
    setIsRunning(!isRunning);
  };

  const handleEndEarly = () => {
    // Treat as successfully achieved for gameplay fun
    handleCompleteSession();
  };

  // Convert time to MM:SS format
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex-1 flex flex-col justify-between py-10 px-6 bg-[#0B1210] relative min-h-screen text-[#dde4e0]">
      {/* Background organic details */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=600')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1210]/95 via-transparent to-[#0B1210]/95" />
      </div>

      {/* Top Banner and Badge */}
      <header className="z-10 flex flex-col items-center gap-4 mt-6">
        <div className="flex items-center gap-2 bg-[#1a211f]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/5 shadow-[0_0_15px_rgba(58,130,212,0.1)]">
          <span className="material-symbols-outlined text-[#3A82D4] text-[18px]">waves</span>
          <span className="font-mono text-xs uppercase tracking-wider text-[#b9cac4]">
            40Hz Gamma Sintonizado
          </span>
        </div>
        <h1 className="font-display font-bold text-lg text-white/90 text-center tracking-wide">
          {sessionTitle}
        </h1>
      </header>

      {/* LCD Clock Widget */}
      <div className="flex-1 flex items-center justify-center z-10 my-8">
        <div 
          className="w-full max-w-sm aspect-[1.8/1] rounded-3xl p-1 border-[1.5px] border-white/10 relative overflow-hidden flex items-center justify-center transition-all duration-300"
          style={{
            background: "linear-gradient(135deg, #13241b 0%, #0a1410 100%)",
            boxShadow: isRunning 
              ? "inset 0px 4px 15px rgba(0,0,0,0.8), 0 0 25px rgba(74, 224, 96, 0.15)"
              : "inset 0px 4px 15px rgba(0,0,0,0.8)"
          }}
        >
          {/* Soft glare screen overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />
          
          {/* Glowing LCD Digits */}
          <div 
            className="font-mono text-[76px] font-light leading-none tracking-widest transition-all duration-300 transform scale-y-105"
            style={{
              color: isRunning ? "#4AE060" : "rgba(74, 224, 96, 0.4)",
              textShadow: isRunning 
                ? "0 0 12px rgba(74, 224, 96, 0.8), 0 0 24px rgba(74, 224, 96, 0.3)" 
                : "none"
            }}
          >
            {formatTime(timeLeft)}
          </div>
        </div>
      </div>

      {/* Active Session Controls */}
      <footer className="z-10 flex gap-4 w-full max-w-sm mx-auto mb-6">
        <button
          onClick={handlePauseToggle}
          className="flex-1 bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 rounded-full py-4 font-sans font-bold text-sm text-white transition-all active:scale-95"
        >
          {isRunning ? "Pausar" : "Retomar"}
        </button>
        <button
          onClick={handleEndEarly}
          className="flex-1 bg-[#3A82D4]/10 hover:bg-[#3A82D4]/20 border border-[#3A82D4]/35 rounded-full py-4 font-sans font-bold text-sm text-[#3A82D4] shadow-[0_0_20px_rgba(58,130,212,0.15)] transition-all active:scale-95"
        >
          Encerrar
        </button>
      </footer>
    </div>
  );
}
