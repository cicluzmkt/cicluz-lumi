import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";
import LumiOrb from "../components/LumiOrb";
import GlassCard from "../components/GlassCard";

const MOODS = ["😰", "😔", "😐", "🙂", "😄"];

export default function Foco() {
  const navigate = useNavigate();
  const [state, store] = useAppStore();

  const handleMoodSelect = (m: string) => {
    store.setMood(m);
  };

  const handleStartSession = (titulo: string, minutos: number) => {
    // Navigate passing session parameters in state to configure FocoSessao
    navigate("/foco/sessao", { state: { titulo, minutos } });
  };

  return (
    <div className="flex-1 flex flex-col pb-36 pt-6 px-6 bg-[#0B1210] relative min-h-screen text-[#dde4e0]">
      {/* Background layers */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.10] bg-radial-at-t from-[#3A82D4]/20 via-transparent to-transparent z-0" />
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] bg-[radial-gradient(circle,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:30px_30px]" />

      {/* TopAppBar */}
      <header className="flex justify-between items-center z-10 w-full mb-6">
        <button 
          onClick={() => navigate("/vida")}
          className="text-white border border-white/10 bg-white/5 w-10 h-10 rounded-full flex items-center justify-center hover:border-white/20 active:scale-95 transition-all outline-none"
        >
          <span className="material-symbols-outlined text-lg">spa</span>
        </button>
        <div className="flex flex-col items-center">
          <p className="text-lumi font-mono text-[9px] tracking-widest uppercase leading-none mb-1">
            Treino Fisiológico de Energia
          </p>
          <h1 className="font-sans font-black text-xl tracking-tighter leading-none italic text-white" style={{ fontFamily: "'Helvetica Neue', system-ui, sans-serif" }}>
            CICLUZ <span className="text-[#00F5D4]">LUMI</span>
          </h1>
          <p className="font-sans text-[10px] text-white/50 mt-1">
            Tempo Sintonizado • {state.userName.split(" ")[0]}
          </p>
        </div>
        <button 
          onClick={() => navigate("/voce/configuracoes")}
          className="text-white border border-white/10 bg-white/5 w-10 h-10 rounded-full flex items-center justify-center hover:border-white/20 active:scale-95 transition-all outline-none"
        >
          <span className="material-symbols-outlined text-lg">settings</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col gap-6 z-10">
        
        {/* Mood Check-in */}
        <section className="flex flex-col gap-4 items-center">
          <p className="text-lumi font-mono text-[10px] tracking-widest uppercase mb-0.5">Sintonia Diária</p>
          <h2 className="font-sans font-extrabold text-xl text-center text-white italic tracking-tight leading-none" style={{ fontFamily: "'Helvetica Neue', system-ui, sans-serif" }}>Como você está hoje?</h2>
          <div className="flex justify-center gap-3 w-full max-w-sm">
            {MOODS.map((m) => {
              const isActive = state.mood === m;
              return (
                <button
                  key={m}
                  onClick={() => handleMoodSelect(m)}
                  className={`w-12 h-12 rounded-full cursor-pointer flex items-center justify-center text-xl transition-all duration-300 ${
                    isActive
                      ? "text-4xl bg-[#3A82D4]/20 border-2 border-foco shadow-[0_0_20px_rgba(58,130,212,0.6)] scale-110"
                      : "bg-[#121E1A]/60 hover:scale-105 border border-white/5 text-xl"
                  }`}
                >
                  {m}
                </button>
              );
            })}
          </div>
        </section>

        {/* Sessions Grid */}
        <section className="flex flex-col gap-4">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-white/40 ml-1 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3A82D4]" /> Sessões Sugeridas
          </h3>
          <div className="grid grid-cols-2 gap-4">
            
            {/* Meditação Profunda */}
            <div 
              onClick={() => handleStartSession("Meditação Profunda", 20)}
              className="relative h-44 rounded-2xl overflow-hidden glass-panel group flex flex-col justify-between p-4 cursor-pointer active:scale-95 transition-all text-left shadow-[0_4px_20px_rgba(0,0,0,0.5)] border border-white/5"
            >
              <div className="absolute inset-0 bg-[#3a82d4]/15 z-0" />
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay blur-[1px] transition-transform duration-500 group-hover:scale-105" 
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=400')` }}
              />
              <div className="relative z-10">
                <span className="text-2xl mb-1.5 block">🌊</span>
                <h3 className="font-sans font-extrabold text-white text-base leading-tight">Meditação Profunda</h3>
                <p className="font-mono text-[10px] text-[#b9cac4] mt-0.5">20 min</p>
              </div>
              <button className="relative z-10 self-start text-[10px] uppercase tracking-wider font-extrabold px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-1">
                Iniciar <span className="material-symbols-outlined text-[12px] font-bold">arrow_forward</span>
              </button>
            </div>

            {/* Foco Total */}
            <div 
              onClick={() => handleStartSession("Foco Total", 45)}
              className="relative h-44 rounded-2xl overflow-hidden glass-panel group flex flex-col justify-between p-4 cursor-pointer active:scale-95 transition-all text-left shadow-[0_4px_20px_rgba(0,0,0,0.5)] border border-white/5"
            >
              <div className="absolute inset-0 bg-[#27ae60]/10 z-0" />
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay blur-[1px] transition-transform duration-500 group-hover:scale-105" 
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=400')` }}
              />
              <div className="relative z-10">
                <span className="text-2xl mb-1.5 block">🎯</span>
                <h3 className="font-sans font-extrabold text-white text-base leading-tight">Foco Total</h3>
                <p className="font-mono text-[10px] text-[#b9cac4] mt-0.5">45 min</p>
              </div>
              <button className="relative z-10 self-start text-[10px] uppercase tracking-wider font-extrabold px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-1">
                Iniciar <span className="material-symbols-outlined text-[12px] font-bold">arrow_forward</span>
              </button>
            </div>

            {/* Respiração 4-7-8 */}
            <div 
              onClick={() => handleStartSession("Respiração 4-7-8", 5)}
              className="relative h-44 rounded-2xl overflow-hidden glass-panel group flex flex-col justify-between p-4 cursor-pointer active:scale-95 transition-all text-left shadow-[0_4px_20px_rgba(0,0,0,0.5)] border border-white/5"
            >
              <div className="absolute inset-0 bg-[#ffb955]/10 z-0" />
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay blur-[1px] transition-transform duration-500 group-hover:scale-105" 
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=400')` }}
              />
              <div className="relative z-10">
                <span className="text-2xl mb-1.5 block">🌬️</span>
                <h3 className="font-sans font-extrabold text-white text-base leading-tight">Respiração 4-7-8</h3>
                <p className="font-mono text-[10px] text-[#b9cac4] mt-0.5">5 min</p>
              </div>
              <button className="relative z-10 self-start text-[10px] uppercase tracking-wider font-extrabold px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-1">
                Iniciar <span className="material-symbols-outlined text-[12px] font-bold">arrow_forward</span>
              </button>
            </div>

            {/* Frequências */}
            <div 
              onClick={() => navigate("/foco/frequencias")}
              className="relative h-44 rounded-2xl overflow-hidden glass-panel group flex flex-col justify-between p-4 cursor-pointer active:scale-95 transition-all text-left shadow-[0_4px_20px_rgba(0,0,0,0.5)] border border-white/5"
            >
              <div className="absolute inset-0 bg-[#8e44ad]/15 z-0" />
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay blur-[1px] transition-transform duration-500 group-hover:scale-105" 
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1614113489855-66422ad300a4?q=80&w=400')` }}
              />
              <div className="relative z-10">
                <span className="text-2xl mb-1.5 block">🎵</span>
                <h3 className="font-sans font-extrabold text-white text-base leading-tight">Frequências</h3>
                <p className="font-mono text-[10px] text-[#b9cac4] mt-0.5">chakra tones</p>
              </div>
              <button className="relative z-10 self-start text-[10px] uppercase tracking-wider font-extrabold px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-1">
                Iniciar <span className="material-symbols-outlined text-[12px] font-bold">arrow_forward</span>
              </button>
            </div>

          </div>
        </section>

      </main>
    </div>
  );
}
