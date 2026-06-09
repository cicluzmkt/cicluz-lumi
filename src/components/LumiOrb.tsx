import React from "react";

interface LumiOrbProps {
  size?: "sm" | "md" | "lg" | "xl";
}

export default function LumiOrb({ size = "md" }: LumiOrbProps) {
  // Translate sizes to dimensions
  const dimensions = {
    sm: { wrapper: "w-10 h-10", core: "w-5 h-5", rings: ["w-6 h-6 opacity-30", "w-8 h-8 opacity-20", "w-10 h-10 opacity-10"] },
    md: { wrapper: "w-24 h-24", core: "w-12 h-12", rings: ["w-14 h-14 opacity-30", "w-18 h-18 opacity-20", "w-22 h-22 opacity-10"] },
    lg: { wrapper: "w-40 h-40", core: "w-16 h-16", rings: ["w-20 h-20 opacity-45", "w-28 h-28 opacity-25", "w-36 h-36 opacity-10"] },
    xl: { wrapper: "w-48 h-48", core: "w-24 h-24", rings: ["w-28 h-28 opacity-45", "w-36 h-36 opacity-25", "w-44 h-44 opacity-10"] }
  };

  const current = dimensions[size];

  return (
    <div className={`relative flex items-center justify-center ${current.wrapper}`}>
      {/* Outer rings with pulse animations */}
      <div 
        className={`absolute rounded-full bg-lumi/15 blur-[6px] animate-[ping_4s_ease-in-out_infinite] ${current.rings[2]}`} 
        style={{ animationDelay: "1s" }}
      />
      <div 
        className={`absolute rounded-full bg-lumi/25 blur-[4px] animate-breath ${current.rings[1]}`} 
        style={{ animationDelay: "0.5s" }}
      />
      <div 
        className={`absolute rounded-full bg-lumi/40 blur-[2px] animate-breath ${current.rings[0]}`}
      />
      {/* Orb Core */}
      <div 
        className={`rounded-full bg-gradient-to-tr from-[#00dfc1] to-[#26fedc] shadow-[0_0_35px_rgba(0,245,212,0.85)] border border-white/20 select-none pointer-events-none ${current.core} animate-[pulse_3s_ease-in-out_infinite]`}
      />
    </div>
  );
}
