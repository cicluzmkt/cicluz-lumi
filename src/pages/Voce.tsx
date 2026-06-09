import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";
import GlassCard from "../components/GlassCard";

export default function Voce() {
  const navigate = useNavigate();
  const [state, store] = useAppStore();

  // Determine Level Name based on XP metrics
  const getLevelName = (xp: number) => {
    if (xp < 100) return "Semente";
    if (xp < 250) return "Brotar";
    if (xp < 500) return "Sintonizado";
    return "Mestre Lumi";
  };

  return (
    <div className="flex-1 flex flex-col pb-36 pt-6 px-6 bg-[#0B1210] relative min-h-screen text-[#dde4e0]">
      {/* Background aurora meshes and geometry overlays */}
      <div className="fixed inset-0 pointer-events-none z-[-3] bg-[radial-gradient(circle_at_50%_-20%,rgba(255,255,255,0.06)_0%,rgba(11,18,16,0)_70%)]" />
      <div className="fixed inset-0 pointer-events-none z-[-2] opacity-[0.02] bg-[url('data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\' viewBox=\'0 0 100 100\'%3E%3Ccircle cx=\'50\' cy=\'50\' r=\'40\' stroke=\'white\' stroke-width=\'1\' fill=\'none\'/%3E%3C/svg%3E')] bg-[size:100px_100px]" />

      {/* Top App Bar */}
      <header className="flex justify-between items-center z-10 w-full mb-6">
        <button 
          onClick={() => navigate("/vida")}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 cursor-pointer hover:border-white/20 active:scale-95 transition-all text-white/80"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <div className="flex flex-col items-center">
          <p className="text-[#3A82D4] font-mono text-[9px] tracking-widest uppercase leading-none mb-1">
            Alinhamento e Progresso
          </p>
          <h1 className="font-sans font-black text-xl tracking-tighter leading-none italic text-white" style={{ fontFamily: "'Helvetica Neue', system-ui, sans-serif" }}>
            VOCÊ
          </h1>
        </div>
        <button 
          onClick={() => navigate("/voce/configuracoes")}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 cursor-pointer hover:border-white/20 active:scale-95 transition-all text-white/80"
        >
          <span className="material-symbols-outlined text-[20px]">settings</span>
        </button>
      </header>

      {/* Main Canvas Scrollable */}
      <main className="flex-1 flex flex-col gap-6 z-10">
        
        {/* Profile Header section */}
        <section className="flex flex-col items-center gap-4 text-center mt-2">
          <div className="relative">
            {/* Spinning/breathing avatar layers */}
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-lumi to-foco opacity-20 blur-[6px] animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-[-4px] rounded-full bg-gradient-to-tr from-[#F5A623]/30 to-transparent blur-sm animate-breath" />
            
            <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-white/40 bg-[#1a211f] flex items-center justify-center shadow-lg">
              <img 
                alt="Profile Avatar" 
                className="w-full h-full object-cover opacity-90"
                style={{ imageReferrerPolicy: "no-referrer" }}
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
              />
            </div>

            {/* Level Badge badge */}
            <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 glass-panel px-3.5 py-1 rounded-full border border-white/35 flex items-center gap-1.5 z-20 shadow-[0_4px_12px_rgba(0,245,212,0.2)]">
              <span className="text-[10px]">✨</span>
              <span className="font-sans text-[10px] text-white font-extrabold uppercase tracking-widest leading-none">
                {getLevelName(state.xp)}
              </span>
            </div>
          </div>

          <div className="mt-3.5">
            <h2 className="font-display font-bold text-lg text-white">{state.userName}</h2>
            <p className="font-sans text-xs text-on-surface-variant font-medium tracking-wide uppercase mt-0.5">Explorador do Foco</p>
          </div>

          {/* XP Progress Slider */}
          <div className="w-full max-w-xs mt-2.5">
            <div className="flex justify-between font-mono text-[10px] text-white/70 mb-2">
              <span>{state.xp} XP</span>
              <span className="font-semibold text-sonhos">300 XP (Próximo Nível)</span>
            </div>
            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden border border-white/15">
              <div 
                className="h-full bg-gradient-to-r from-lumi to-foco rounded-full transition-all duration-500 relative" 
                style={{ width: `${Math.min((state.xp / 300) * 100, 100)}%` }}
              >
                <div className="absolute top-0 right-0 bottom-0 w-2.5 bg-white/40 blur-[1px]" />
              </div>
            </div>
          </div>
        </section>

        {/* Bento Stats Row */}
        <section className="grid grid-cols-3 gap-3">
          <div className="glass-panel p-4 flex flex-col items-center justify-center gap-2 relative overflow-hidden group">
            <span className="material-symbols-outlined text-[28px] text-[#3A82D4] opacity-80 group-hover:opacity-100 transition-opacity">hourglass_empty</span>
            <span className="font-mono text-2xl font-light text-white leading-none">37</span>
            <span className="font-sans text-[9px] text-[#b9cac4] uppercase tracking-wider text-center leading-tight">Focus Horas</span>
          </div>

          <div className="glass-panel p-4 flex flex-col items-center justify-center gap-2 relative overflow-hidden group">
            <span className="material-symbols-outlined text-[28px] text-[#E85C3A] opacity-80 group-hover:opacity-100 transition-opacity" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
            <span className="font-mono text-2xl font-light text-white leading-none">{state.streak}</span>
            <span className="font-sans text-[9px] text-[#b9cac4] uppercase tracking-wider text-center leading-tight">Streak Dia</span>
          </div>

          <div className="glass-panel p-4 flex flex-col items-center justify-center gap-2 relative overflow-hidden group">
            <span className="material-symbols-outlined text-[28px] text-[#F5A623] opacity-80 group-hover:opacity-100 transition-opacity">bar_chart</span>
            <span className="font-mono text-2xl font-light text-white leading-none">31%</span>
            <span className="font-sans text-[9px] text-[#b9cac4] uppercase tracking-wider text-center leading-tight">Rank Global</span>
          </div>
        </section>

        {/* Unlocked Crystals snapping row */}
        <section className="flex flex-col gap-3">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-white/40 ml-1 text-left flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" /> Cristais Conquistados
          </h3>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-3 px-1 snap-x">
            
            {[
              {
                id: "orgulho",
                nome: "Orgulho",
                porcentagem: "Obtida 23%",
                icon: "workspace_premium",
                colorClass: "text-foco",
                gradient: "from-[#3A82D4] to-[#00F5D4]",
                shadow: "shadow-[0_0_15px_rgba(58,130,212,0.4)]",
                glowBg: "bg-[#3A82D4]/15"
              },
              {
                id: "engajada",
                nome: "Engajada",
                porcentagem: "Obtida 92%",
                icon: "spa",
                colorClass: "text-chakra-heart",
                gradient: "from-[#27AE60] to-[#4AE060]",
                shadow: "shadow-[0_0_15px_rgba(39,174,96,0.4)]",
                glowBg: "bg-[#27AE60]/15"
              },
              {
                id: "decidida",
                nome: "Decidida",
                porcentagem: "Obtida 93%",
                icon: "military_tech",
                colorClass: "text-sonhos",
                gradient: "from-[#F5A623] to-[#ffe086]",
                shadow: "shadow-[0_0_15px_rgba(245,166,35,0.4)]",
                glowBg: "bg-[#F5A623]/15"
              },
              {
                id: "habilidosa",
                nome: "Habilidosa",
                porcentagem: "Obtida 65%",
                icon: "psychology",
                colorClass: "text-[#E0519B]",
                gradient: "from-[#9B51E0] to-[#E0519B]",
                shadow: "shadow-[0_0_15px_rgba(155,81,224,0.4)]",
                glowBg: "bg-[#9B51E0]/15"
              }
            ].map((c) => {
              const isUnlocked = state.cristaisConquistados.includes(c.id);
              return (
                <div 
                  key={c.id} 
                  onClick={() => store.toggleCristal(c.id)}
                  className={`flex flex-col items-center gap-2.5 min-w-[90px] snap-center cursor-pointer transition-all active:scale-95 ${
                    isUnlocked ? "opacity-100" : "opacity-35 hover:opacity-50"
                  }`}
                >
                  <div className="w-18 h-20 relative flex items-center justify-center group">
                    {isUnlocked && <div className={`absolute inset-0 ${c.glowBg} blur-lg rounded-full animate-breath`} />}
                    <div 
                      className={`w-14 h-16 p-[1px] transition-all ${
                        isUnlocked 
                          ? `bg-gradient-to-br ${c.gradient} ${c.shadow}` 
                          : "border border-dashed border-white/20"
                      }`}
                      style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
                    >
                      <div className="w-full h-full bg-[#0B1210] flex items-center justify-center relative overflow-hidden" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}>
                        <span className={`material-symbols-outlined text-lg ${isUnlocked ? c.colorClass : "text-white/40"}`}>
                          {isUnlocked ? c.icon : "lock"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-center leading-tight">
                    <span className="font-sans text-xs text-white font-medium block">{c.nome}</span>
                    <span className="font-sans text-[9px] text-white/50">
                      {isUnlocked ? c.porcentagem : "BLOQUEADO"}
                    </span>
                  </div>
                </div>
              );
            })}

          </div>
        </section>

        {/* Quick Menu list */}
        <section className="flex flex-col gap-3">
          
          <Link 
            to="/voce/podcast"
            className="glass-panel p-4.5 rounded-xl flex items-center justify-between group active:scale-[0.98] transition-all border border-white/5 text-left"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-colors group-hover:border-lumi/40">
                <span className="material-symbols-outlined text-white text-base">podcasts</span>
              </div>
              <span className="font-sans font-bold text-sm text-white">Podcast Lumi Cast</span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant text-base group-hover:translate-x-1.5 transition-transform duration-300">chevron_right</span>
          </Link>

          <div 
            onClick={() => {
              store.addXP(10);
              alert("Lumi Insights: 'Praticar o Foco nas manhãs eleva em 35% o seu alinhamento com o Chakra Laríngeo!'");
            }}
            className="glass-panel p-4.5 rounded-xl flex items-center justify-between group active:scale-[0.98] transition-all border border-white/5 cursor-pointer text-left"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-colors group-hover:border-lumi/40">
                <span className="material-symbols-outlined text-white text-base">lightbulb</span>
              </div>
              <span className="font-sans font-bold text-sm text-white">Meus Insights Diários</span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant text-base group-hover:translate-x-1.5 transition-transform duration-300">chevron_right</span>
          </div>

          <Link 
            to="/voce/configuracoes"
            className="glass-panel p-4.5 rounded-xl flex items-center justify-between group active:scale-[0.98] transition-all border border-white/5 text-left"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-colors group-hover:border-lumi/40">
                <span className="material-symbols-outlined text-white text-base">settings</span>
              </div>
              <span className="font-sans font-bold text-sm text-white">Configurações de Conta</span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant text-base group-hover:translate-x-1.5 transition-transform duration-300">chevron_right</span>
          </Link>

        </section>

      </main>
    </div>
  );
}
