import React, { ReactNode } from "react";
import { useAppStore } from "../store/useAppStore";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  interactive?: boolean;
  id?: string;
}

export default function GlassCard({
  children,
  className = "",
  onClick,
  interactive = false,
  id,
}: GlassCardProps) {
  const [state] = useAppStore();
  const isLight = state.theme === "light";

  const baseClasses = `backdrop-blur-[16px] rounded-xl border border-[var(--border)] text-[var(--text-primary)] select-none p-4`;
  
  const interactiveClasses = interactive
    ? "transition-all duration-300 active:scale-[0.97] hover:bg-current/5 cursor-pointer"
    : "";

  return (
    <div
      id={id}
      style={{ background: "var(--card)" }}
      onClick={onClick}
      className={`${baseClasses} ${interactiveClasses} ${className}`}
    >
      {children}
    </div>
  );
}
