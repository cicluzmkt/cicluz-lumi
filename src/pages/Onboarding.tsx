import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";
import LumiOrb from "../components/LumiOrb";

export default function Onboarding() {
  const navigate = useNavigate();
  const [state, store] = useAppStore();
  const [step, setStep] = useState(1);

  // Form states initialized to standard values
  const [name, setName] = useState(state.userName || "Marco");
  const [objective, setObjective] = useState(state.objetivo || "Proteger o Focus");
  const [momento, setMomento] = useState(state.momento || "Trabalho / Estudo");
  const [frequencia, setFrequencia] = useState(state.frequencia || "Diariamente");

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      // Complete Onboarding
      store.updateState({
        userName: name,
        objetivo: objective,
        momento,
        frequencia,
        onboardingCompleted: true,
      });
      store.addXP(45); // Gift 45 XP on startup!
      navigate("/vida");
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const isLight = state.theme === "light";

  return (
    <div className={`flex-1 flex flex-col justify-between py-8 px-6 bg-transparent relative min-h-screen transition-colors duration-500 ${
      isLight ? "text-slate-800" : "text-[#dde4e0]"
    }`}>
      {/* Background patterns */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025] animate-spin-slow bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:20px_20px]" />
      
      {/* Header bar */}
      <header className="flex justify-between items-center z-10">
        {step > 1 ? (
          <button 
            type="button"
            onClick={handlePrevious}
            className={`flex items-center gap-1.5 transition-colors ${
              isLight ? "text-slate-600 hover:text-slate-900" : "text-on-surface-variant/80 hover:text-white"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span className="text-xs uppercase tracking-wide">Voltar</span>
          </button>
        ) : (
          <div className="w-10 h-6" /> // spacer
        )}
        <span className={`font-mono text-xs tracking-wider ${isLight ? "text-black/40" : "text-white/40"}`}>
          Passo {step} de 5
        </span>
      </header>

      {/* Main step container */}
      <div className="flex-1 flex flex-col items-center justify-center my-6 z-10">
        
        {/* Animated Orb matching step visual colors */}
        <div className="mb-8">
          <LumiOrb size={step === 5 ? "lg" : "md"} />
        </div>

        {/* Step 1: Name Input */}
        {step === 1 && (
          <div className="w-full text-center space-y-6 animate-fade-in">
            <div>
              <p className={`font-medium text-xs tracking-wider uppercase opacity-60 mb-2 ${
                isLight ? "text-slate-500" : "text-on-surface-variant"
              }`}>
                Seja muito bem-vindo
              </p>
              <h1 className={`font-display font-extrabold text-2xl leading-tight ${isLight ? "text-slate-900" : "text-white"}`}>
                Para começar, qual é o seu nome?
              </h1>
            </div>
            
            <div className="relative group">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full rounded-full py-4 px-6 text-center focus:outline-none focus:border-lumi/50 focus:ring-1 focus:ring-lumi/50 transition-all text-base font-medium shadow-sm ${
                  isLight 
                    ? "bg-white border-black/10 text-slate-900 shadow-md" 
                    : "bg-[#121E1A]/60 border border-white/10 text-white"
                }`}
                placeholder="Seu nome"
              />
            </div>
          </div>
        )}

        {/* Step 2: Goal/Objetivo */}
        {step === 2 && (
          <div className="w-full text-center space-y-6">
            <div>
              <p className={`font-medium text-xs tracking-wider uppercase opacity-60 mb-2 ${
                isLight ? "text-slate-500" : "text-on-surface-variant"
              }`}>
                Conexão Lumi
              </p>
              <h1 className={`font-display font-extrabold text-2xl leading-tight ${isLight ? "text-slate-900" : "text-white"}`}>
                Qual o seu principal objetivo?
              </h1>
            </div>

            <div className="grid grid-cols-1 gap-3 max-w-xs mx-auto">
              {[
                "Proteger o Focus",
                "Alcançar Clareza Mental",
                "Equilíbrio de Energia",
                "Viver Consciente",
              ].map((obj) => (
                <button
                  key={obj}
                  type="button"
                  onClick={() => setObjective(obj)}
                  className={`w-full py-3.5 px-5 rounded-xl border text-center transition-all cursor-pointer ${
                    objective === obj
                      ? "border-lumi bg-lumi/10 text-lumi shadow-[0_0_15px_rgba(0,245,212,0.15)] font-semibold"
                      : isLight
                        ? "border-black/5 bg-black/5 text-[#1C2523] hover:border-black/10"
                        : "border-white/5 bg-[#121E1A]/40 text-on-surface hover:border-white/15"
                  }`}
                >
                  {obj}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Moment/Momento */}
        {step === 3 && (
          <div className="w-full text-center space-y-6">
            <div>
              <p className={`font-medium text-xs tracking-wider uppercase opacity-60 mb-2 ${
                isLight ? "text-slate-500" : "text-on-surface-variant"
              }`}>
                Proteção Ativa
              </p>
              <h1 className={`font-display font-extrabold text-2xl leading-tight ${isLight ? "text-slate-900" : "text-white"}`}>
                Quando você mais precisa de foco?
              </h1>
            </div>

            <div className="grid grid-cols-1 gap-3 max-w-xs mx-auto">
              {[
                "Trabalho / Estudo",
                "Rotina Matinal",
                "Rituais Noturnos",
                "Momentos de Estresse",
              ].map((mom) => (
                <button
                  key={mom}
                  type="button"
                  onClick={() => setMomento(mom)}
                  className={`w-full py-3.5 px-5 rounded-xl border text-center transition-all cursor-pointer ${
                    momento === mom
                      ? "border-oceano bg-oceano/10 text-oceano shadow-[0_0_15px_rgba(58,130,212,0.15)] font-semibold"
                      : isLight
                        ? "border-black/5 bg-black/5 text-[#1C2523] hover:border-black/10"
                        : "border-white/5 bg-[#121E1A]/40 text-on-surface hover:border-white/15"
                  }`}
                >
                  {mom}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Frequency/Frequência */}
        {step === 4 && (
          <div className="w-full text-center space-y-6">
            <div>
              <p className={`font-medium text-xs tracking-wider uppercase opacity-60 mb-2 ${
                isLight ? "text-slate-500" : "text-on-surface-variant"
              }`}>
                Hábito Saudável
              </p>
              <h1 className={`font-display font-extrabold text-2xl leading-tight ${isLight ? "text-slate-900" : "text-white"}`}>
                Com que frequência pretende usar?
              </h1>
            </div>

            <div className="grid grid-cols-1 gap-3 max-w-xs mx-auto">
              {[
                "Diariamente",
                "3x por semana",
                "Apenas finais de semana",
                "Quando me sentir ansioso",
              ].map((freq) => (
                <button
                  key={freq}
                  type="button"
                  onClick={() => setFrequencia(freq)}
                  className={`w-full py-3.5 px-5 rounded-xl border text-center transition-all cursor-pointer ${
                    frequencia === freq
                      ? "border-sonhos bg-sonhos/10 text-sonhos shadow-[0_0_15px_rgba(245,166,35,0.15)] font-semibold"
                      : isLight
                        ? "border-black/5 bg-black/5 text-[#1C2523] hover:border-black/10"
                        : "border-white/5 bg-[#121E1A]/40 text-on-surface hover:border-white/15"
                  }`}
                >
                  {freq}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: Ready/Pronto */}
        {step === 5 && (
          <div className="w-full text-center space-y-4 max-w-xs">
            <div>
              <p className="text-lumi font-bold text-xs tracking-widest uppercase mb-1">
                Conexão Estabelecida!
              </p>
              <h1 className={`font-display font-extrabold text-2xl leading-tight mb-2 ${isLight ? "text-slate-900" : "text-white"}`}>
                Pronto para a jornada, {name}?
              </h1>
              <p className={`text-sm ${isLight ? "text-slate-700" : "text-on-surface-variant/80"}`}>
                A Lumi está sintonizada com sua intenção de <strong className={isLight ? "text-slate-950 font-extrabold" : "text-white"}>{objective}</strong>.
              </p>
            </div>

            <div className={`glass-panel p-4 rounded-xl text-left border space-y-2.5 ${
              isLight ? "border-black/10 bg-white/80 shadow-sm" : "border-white/10 bg-void/50"
            }`}>
              <div className="flex justify-between items-center text-xs">
                <span className={isLight ? "text-slate-500" : "text-white/60"}>Agente:</span>
                <span className="font-semibold text-lumi">Cicluz Lumi active</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className={isLight ? "text-slate-500" : "text-white/60"}>Foco Atômico:</span>
                <span className={isLight ? "text-slate-900 font-medium" : "text-white/90"}>{momento}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className={isLight ? "text-slate-500" : "text-white/60"}>Frequência:</span>
                <span className={isLight ? "text-slate-900 font-medium" : "text-white/90"}>{frequencia}</span>
              </div>
              <div className={`flex justify-between items-center text-xs border-t pt-2 ${isLight ? "border-black/5" : "border-white/5"}`}>
                <span className={isLight ? "text-slate-500" : "text-white/60"}>Bônus Inicial:</span>
                <span className="font-semibold text-sonhos font-mono">+45 XP</span>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Button to proceed */}
      <div className="w-full space-y-4 z-10">
        <button
          type="button"
          onClick={handleNext}
          disabled={step === 1 && !name.trim()}
          className="w-full py-4 text-center rounded-full bg-gradient-to-r from-lumi to-foco text-void font-display font-extrabold text-base transition-all active:scale-[0.98] shadow-[0_0_30px_rgba(0,245,212,0.3)] hover:brightness-110 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
        >
          {step === 5 ? "Começar a Jornada" : "Continuar"}
        </button>
      </div>
    </div>
  );
}
