import React from "react";
import { useAppStore } from "../store/useAppStore";

export default function XpToast() {
  const [state] = useAppStore();

  if (!state.xpToastMessage) return null;

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-[340px] px-4 pointer-events-none transition-all duration-300 transform animate-bounce">
      <div className="glass-heavy px-4 py-3 rounded-full flex items-center justify-between border border-lumi/30 shadow-[0_0_25px_rgba(0,245,212,0.3)] bg-void/90 gap-3">
        <div className="flex items-center gap-2">
          {/* Glowing dot */}
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lumi opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-lumi"></span>
          </span>
          <span className="font-display font-bold text-lumi text-sm tracking-wide">
            {state.xpToastMessage}
          </span>
        </div>
        <span className="font-mono text-xs text-white/50">✨</span>
      </div>
    </div>
  );
}
