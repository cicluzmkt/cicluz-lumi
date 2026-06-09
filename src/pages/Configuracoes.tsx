import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";
import GlassCard from "../components/GlassCard";

export default function Configuracoes() {
  const navigate = useNavigate();
  const [state, store] = useAppStore();

  const [name, setName] = useState(state.userName);
  const [objetivo, setObjetivo] = useState(state.objetivo);
  const [chakra, setChakra] = useState(state.momento);
  const [frequencia, setFrequencia] = useState(state.frequencia);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    store.updateState({
      userName: name,
      objetivo: objetivo,
      momento: chakra,
      frequencia: frequencia,
    });
    alert("Configurações atualizadas!");
    navigate("/voce");
  };

  const handleResetOnboarding = () => {
    if (confirm("Deseja reiniciar a jornada e fazer o onboarding novamente?")) {
      store.resetStore();
      navigate("/onboarding");
    }
  };

  const isLight = state.theme === "light";

  const labelClass = `text-[10px] block mb-1 font-bold uppercase tracking-wider ${
    isLight ? "text-slate-500" : "text-white/50"
  }`;

  const inputClass = `w-full border rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-lumi/50 transition-all ${
    isLight ? "bg-white/90 border-black/10 text-slate-900" : "bg-void border-white/10 text-white"
  }`;

  return (
    <div className={`flex-1 flex flex-col pb-36 pt-6 px-6 bg-transparent relative min-h-screen transition-colors duration-500 ${
      isLight ? "text-slate-800" : "text-[#dde4e0]"
    }`}>
      {/* TopAppBar */}
      <nav className="flex justify-between items-center z-10 w-full mb-6">
        <button 
          onClick={() => navigate("/voce")}
          className={`w-10 h-10 flex items-center justify-center rounded-full border cursor-pointer scale-95 active:scale-90 transition-all ${
            isLight ? "bg-white/80 border-black/10 text-slate-800 hover:border-black/20" : "bg-white/5 border-white/10 text-white/80 hover:border-white/20"
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <h1 className={`font-display font-extrabold text-lg ${isLight ? "text-slate-950" : "text-white"}`}>Configurações</h1>
        <div className={`w-10 h-10 flex items-center justify-center border rounded-full ${
          isLight ? "bg-white/80 border-black/10 text-slate-600" : "bg-white/5 border-white/5 text-white/50"
        }`}>
          <span className="material-symbols-outlined text-[20px]">spa</span>
        </div>
      </nav>

      {/* Main Form container */}
      <main className="flex-grow z-10 max-w-sm mx-auto w-full">
        <form onSubmit={handleSave} className="flex flex-col gap-5 text-left">
          
          <GlassCard className={`p-5 border flex flex-col gap-4 ${isLight ? "border-black/5" : "border-white/5"}`}>
            
            {/* Avatar upload representation */}
            <div className="flex flex-col items-center gap-2.5 pb-2">
              <div className={`relative w-18 h-18 rounded-full overflow-hidden border shadow-lg ${
                isLight ? "border-black/10" : "border-white/10"
              }`}>
                <img 
                  alt="Profile Avatar" 
                  className="w-full h-full object-cover" 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop" 
                />
              </div>
              <button 
                type="button" 
                onClick={() => alert("Alterar foto simulado com sucesso!")}
                className="text-[10px] font-bold text-lumi tracking-wider uppercase hover:brightness-110 active:scale-95 transition-all"
              >
                Alterar Avatar
              </button>
            </div>

            {/* Input Name */}
            <div>
              <label className={labelClass}>Seu Nome Sagrado</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Input Objetivo */}
            <div>
              <label className={labelClass}>O que procura no Cicluz?</label>
              <input
                type="text"
                value={objetivo}
                onChange={(e) => setObjetivo(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Input Momento */}
            <div>
              <label className={labelClass}>Momento Espiritual</label>
              <input
                type="text"
                value={chakra}
                onChange={(e) => setChakra(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Input Frequencia */}
            <div>
              <label className={labelClass}>Frequência Preferida</label>
              <select 
                value={frequencia} 
                onChange={(e) => setFrequencia(e.target.value)}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="396Hz">396Hz - Soltar o medo</option>
                <option value="417Hz">417Hz - Transformação e mudança</option>
                <option value="528Hz">528Hz - Paz e milagres (Plexo Solar)</option>
                <option value="639Hz">639Hz - Conexão e amor</option>
                <option value="741Hz">741Hz - Intuição e clareza</option>
                <option value="852Hz">852Hz - Sintonia espiritual</option>
                <option value="963Hz">963Hz - Sintonia cósmica absoluta</option>
              </select>
            </div>

            {/* Tema Visual Option */}
            <div>
              <label className={labelClass}>Tema: Modo Escuro / Modo Claro</label>
              <div className="flex items-center justify-between p-3.5 rounded-xl border border-[var(--border)] bg-black/5 dark:bg-white/5 mt-1.5 transition-all">
                <div className="flex items-center gap-2.5">
                  <span className={`material-symbols-outlined text-[20px] transition-colors duration-300 ${
                    isLight ? "text-[#E09000]" : "text-[#00F5D4]"
                  }`}>
                    {isLight ? "light_mode" : "dark_mode"}
                  </span>
                  <span className="text-xs font-semibold tracking-tight transition-colors duration-300">
                    {isLight ? "Modo Claro Ativo" : "Modo Escuro Ativo"}
                  </span>
                </div>
                
                {/* Switch slider */}
                <button
                  type="button"
                  onClick={() => store.toggleTheme()}
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 relative cursor-pointer flex items-center ${
                    isLight ? "bg-[#00B89C]" : "bg-neutral-700"
                  }`}
                  aria-label="Alternar tema"
                >
                  <div 
                    className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
                      isLight ? "translate-x-6" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>

          </GlassCard>

          {/* Action Button save */}
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-lumi to-foco rounded-full text-void font-display font-extrabold text-xs uppercase shadow-[0_0_20px_rgba(0,245,212,0.25)] transition-all cursor-pointer active:scale-95"
          >
            Salvar Alterações
          </button>

          {/* Reset Onboarding / Developer Section */}
          <button
            type="button"
            onClick={handleResetOnboarding}
            className={`w-full py-3.5 mt-2 bg-transparent border border-dashed rounded-full font-display font-bold text-xs uppercase transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-1.5 ${
              isLight ? "border-red-500/40 text-red-600 hover:bg-red-50" : "border-[#C0392B]/35 text-[#C0392B] hover:bg-red-950/20"
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">refresh</span>
            Zerar Aplicativo e Recomeçar
          </button>

        </form>
      </main>
    </div>
  );
}
