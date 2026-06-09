import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Track {
  frequency: string;
  name: string;
  chakra: string;
  color: string;
  bgGrad: string;
}

const TRACKS: Track[] = [
  { frequency: "396Hz", name: "Liberação de Medo", chakra: "Chakra Básico (Muladhara)", color: "#C0392B", bgGrad: "from-[#C0392B]/20 to-void" },
  { frequency: "417Hz", name: "Transformação e Mudança", chakra: "Chakra Sacral (Svadhisthana)", color: "#E67E22", bgGrad: "from-[#E67E22]/20 to-void" },
  { frequency: "528Hz", name: "Milagres e Reparação (DNA)", chakra: "Chakra Plexo Solar (Manipura)", color: "#F1C40F", bgGrad: "from-[#F1C40F]/20 to-void" },
  { frequency: "639Hz", name: "Conexão e Relacionamentos", chakra: "Chakra Cardíaco (Anahata)", color: "#27AE60", bgGrad: "from-[#27AE60]/20 to-void" },
  { frequency: "741Hz", name: "Despertar da Intuição", chakra: "Chakra Laríngeo (Vishuddha)", color: "#2980B9", bgGrad: "from-[#2980B9]/20 to-void" },
  { frequency: "852Hz", name: "Retorno à Ordem Espiritual", chakra: "Chakra Terceiro Olho (Ajna)", color: "#8E44AD", bgGrad: "from-[#8E44AD]/20 to-void" },
  { frequency: "963Hz", name: "Sintonia Cósmica Divina", chakra: "Chakra Coronário (Sahasrara)", color: "#D7BDE2", bgGrad: "from-[#D7BDE2]/20 to-void" },
];

export default function Frequencias() {
  const navigate = useNavigate();
  const [currentTrack, setCurrentTrack] = useState<Track>(TRACKS[2]); // Default is 528Hz
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSelectTrack = (track: Track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="flex-1 flex flex-col justify-between py-10 px-6 bg-[#0B1210] relative min-h-screen text-[#dde4e0] overflow-hidden select-none">
      
      {/* Background radial glowing based on selected chakra colors */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vh] bg-[radial-gradient(circle,var(--glow-color)_0%,transparent_60%)] rounded-full blur-[90px] transition-all duration-700" 
          style={{ "--glow-color": `${currentTrack.color}15` } as React.CSSProperties}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1210] via-transparent to-[#0B1210]" />
      </div>

      {/* Top Navigation */}
      <header className="z-10 flex justify-between items-center w-full max-w-sm mx-auto mt-4">
        <button 
          onClick={() => navigate("/foco")}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/5 cursor-pointer text-white/80"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="flex flex-col items-center">
          <h1 className="font-display font-extrabold text-base text-white tracking-widest uppercase">Frequências HZ</h1>
          <p className="font-sans text-[10px] text-on-surface-variant font-semibold mt-0.5 tracking-wider uppercase">Solfeggio Tones</p>
        </div>
        <div className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/5 rounded-full text-white/50">
          <span className="material-symbols-outlined">spa</span>
        </div>
      </header>

      {/* Center Chakra Visual Wheel */}
      <div className="flex-1 flex flex-col items-center justify-center z-10 max-w-sm mx-auto w-full my-6">
        <div className="relative w-48 h-48 flex items-center justify-center">
          {/* Outer glowing pulsing aura rings */}
          <div 
            className="absolute inset-0 rounded-full border border-dashed opacity-25 animate-[spin_20s_linear_infinite]" 
            style={{ borderColor: currentTrack.color }}
          />
          <div 
            className={`absolute inset-4 rounded-full border transition-all duration-[2000ms] ${isPlaying ? "scale-110 opacity-30 animate-ping" : "scale-100 opacity-10"}`} 
            style={{ borderColor: currentTrack.color }}
          />
          
          {/* Inner Chakra Core Circle Representation */}
          <div 
            className="w-28 h-28 rounded-full border border-white/10 flex items-center justify-center relative overflow-hidden transition-all duration-500 shadow-2xl"
            style={{ 
              backgroundColor: `${currentTrack.color}10`,
              boxShadow: isPlaying ? `0 0 40px ${currentTrack.color}25` : "none"
            }}
          >
            {/* Spinning/pulsing graphic patterns */}
            <div className={`absolute inset-2 border border-white/5 rounded-full ${isPlaying ? "animate-spin-slow" : ""}`} />
            
            <span 
              className="font-display font-black text-2xl tracking-tight relative z-10 text-white transition-all duration-500"
              style={{ textShadow: isPlaying ? `0 0 15px ${currentTrack.color}` : "none" }}
            >
              {currentTrack.frequency}
            </span>
          </div>
        </div>

        {/* Selected track details */}
        <div className="mt-6 text-center leading-relaxed">
          <h2 className="font-sans font-extrabold text-lg text-white tracking-wide">
            {currentTrack.name}
          </h2>
          <p className="font-sans text-xs font-semibold uppercase tracking-wider mt-1" style={{ color: currentTrack.color }}>
            {currentTrack.chakra}
          </p>
        </div>
      </div>

      {/* Control Buttons & Snapping Tracks selection */}
      <footer className="z-10 flex flex-col gap-5 w-full max-w-sm mx-auto mb-6">
        
        {/* Horizontal tracks shelf */}
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar -mx-6 px-6 py-1">
          {TRACKS.map((t) => {
            const isSelected = currentTrack.frequency === t.frequency;
            return (
              <button
                key={t.frequency}
                onClick={() => handleSelectTrack(t)}
                className={`flex-shrink-0 px-4 py-2.5 rounded-xl border flex flex-col items-center gap-1.5 cursor-pointer transition-all active:scale-95 ${
                  isSelected 
                    ? "bg-white/10 text-white" 
                    : "bg-[#161d1b]/40 border-white/5 text-on-surface-variant hover:text-white"
                }`}
                style={{ borderColor: isSelected ? t.color : undefined }}
              >
                <span className="font-mono text-xs font-bold">{t.frequency}</span>
                <span className="font-sans text-[9px] font-medium opacity-60 uppercase">{t.frequency === "528Hz" ? "Solar" : "Chakra"}</span>
              </button>
            );
          })}
        </div>

        {/* Playback action controls bar */}
        <div className="bg-[#1a211f]/80 border border-white/5 backdrop-blur-xl rounded-2xl p-4.5 flex items-center justify-between shadow-xl">
          <div className="text-left">
            <span className="text-[10px] text-on-surface-variant font-semibold tracking-wide uppercase">REPRODUZINDO</span>
            <h4 className="font-sans font-bold text-sm text-white leading-tight mt-0.5">{currentTrack.frequency} - {currentTrack.name}</h4>
          </div>
          
          <button 
            onClick={handlePlayToggle}
            className="w-12 h-12 rounded-full cursor-pointer bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-lumi transition-colors active:scale-90 shadow-md"
          >
            <span className="material-symbols-outlined font-bold text-lg">
              {isPlaying ? "pause" : "play_arrow"}
            </span>
          </button>
        </div>

      </footer>

    </div>
  );
}
