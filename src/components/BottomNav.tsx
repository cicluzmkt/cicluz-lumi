import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function BottomNav() {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => {
    if (path === "/vida" && (currentPath === "/vida" || currentPath === "/vida/calendario")) return true;
    if (path === "/foco" && (currentPath === "/foco" || currentPath === "/foco/sessao" || currentPath === "/foco/completa" || currentPath === "/foco/frequencias")) return true;
    if (path === "/lumi" && currentPath === "/lumi") return true;
    if (path === "/sonhos" && (currentPath === "/sonhos" || currentPath.startsWith("/sonhos/"))) return true;
    if (path === "/voce" && (currentPath === "/voce" || currentPath === "/voce/podcast" || currentPath === "/voce/configuracoes")) return true;
    return false;
  };

  return (
    <nav 
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex justify-around items-center px-1.5 py-2.5 bg-void/85 backdrop-blur-xl rounded-full border border-white/10 shadow-[0_0_40px_rgba(0,245,212,0.15)] w-[calc(100%-32px)] max-w-[358px]"
      style={{
        boxShadow: currentPath === "/lumi" 
          ? "0 0 45px rgba(0, 245, 212, 0.40)" 
          : currentPath === "/sonhos"
          ? "0 0 45px rgba(245, 166, 35, 0.15)"
          : currentPath === "/vida" || currentPath === "/vida/calendario"
          ? "0 0 45px rgba(232, 92, 58, 0.15)"
          : "0 0 45px rgba(58, 130, 212, 0.15)"
      }}
    >
      {/* Vida Tab */}
      <Link
        to="/vida"
        className={`flex flex-col items-center justify-center transition-all duration-300 ${
          isActive("/vida") 
            ? "text-brasa bg-brasa/10 rounded-full px-4 py-1.5 shadow-[inset_0_0_10px_rgba(232,92,58,0.25)] scale-95" 
            : "text-on-surface-variant/70 hover:text-brasa"
        }`}
      >
        <span className="material-symbols-outlined text-[23px]" style={{ fontVariationSettings: isActive("/vida") ? "'FILL' 1" : "'FILL' 0" }}>auto_awesome</span>
        <span className="font-sans text-[10px] mt-0.5 font-medium">Vida</span>
      </Link>

      {/* Foco Tab */}
      <Link
        to="/foco"
        className={`flex flex-col items-center justify-center transition-all duration-300 ${
          isActive("/foco") 
            ? "text-foco bg-foco/10 rounded-full px-4 py-1.5 shadow-[inset_0_0_10px_rgba(58,130,212,0.25)] scale-95" 
            : "text-on-surface-variant/70 hover:text-foco"
        }`}
      >
        <span className="material-symbols-outlined text-[23px]" style={{ fontVariationSettings: isActive("/foco") ? "'FILL' 1" : "'FILL' 0" }}>timer</span>
        <span className="font-sans text-[10px] mt-0.5 font-medium">Foco</span>
      </Link>

      {/* Lumi (Central Elevado Glow Aurora) */}
      <Link
        to="/lumi"
        className={`relative flex flex-col items-center justify-center transition-all duration-300 ${
          isActive("/lumi")
            ? "text-lumi bg-lumi/10 rounded-full px-5 py-1.5 shadow-[0_0_15px_rgba(0,245,212,0.4),_inset_0_0_10px_rgba(0,245,212,0.30)] scale-100 -translate-y-1.5 border border-lumi/30"
            : "text-on-surface-variant/70 hover:text-lumi -translate-y-1 hover:-translate-y-2"
        }`}
      >
        <div className={`absolute -inset-1.5 bg-lumi/5 rounded-full blur-[4px] animate-pulse duration-[3000ms] ${isActive("/lumi") ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} />
        <span className="material-symbols-outlined text-[25px] relative z-10" style={{ fontVariationSettings: isActive("/lumi") ? "'FILL' 1" : "'FILL' 0" }}>brightness_high</span>
        <span className="font-sans text-[10px] mt-0.5 font-bold relative z-10">Lumi</span>
      </Link>

      {/* Sonhos Tab */}
      <Link
        to="/sonhos"
        className={`flex flex-col items-center justify-center transition-all duration-300 ${
          isActive("/sonhos") 
            ? "text-sonhos bg-sonhos/10 rounded-full px-4 py-1.5 shadow-[inset_0_0_10px_rgba(245,166,35,0.25)] scale-95" 
            : "text-on-surface-variant/70 hover:text-sonhos"
        }`}
      >
        <span className="material-symbols-outlined text-[23px]" style={{ fontVariationSettings: isActive("/sonhos") ? "'FILL' 1" : "'FILL' 0" }}>bedtime</span>
        <span className="font-sans text-[10px] mt-0.5 font-medium">Sonhos</span>
      </Link>

      {/* Você Tab */}
      <Link
        to="/voce"
        className={`flex flex-col items-center justify-center transition-all duration-300 ${
          isActive("/voce") 
            ? "text-white bg-white/10 rounded-full px-4 py-1.5 shadow-[inset_0_0_10px_rgba(255,255,255,0.15)] scale-95" 
            : "text-on-surface-variant/70 hover:text-white"
        }`}
      >
        <span className="material-symbols-outlined text-[23px]" style={{ fontVariationSettings: isActive("/voce") ? "'FILL' 1" : "'FILL' 0" }}>person</span>
        <span className="font-sans text-[10px] mt-0.5 font-medium">Você</span>
      </Link>
    </nav>
  );
}
