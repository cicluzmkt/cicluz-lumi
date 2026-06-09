import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";
import LumiOrb from "../components/LumiOrb";

interface Message {
  id: string;
  sender: "user" | "lumi";
  texto: string;
  timestamp: string;
}

export default function LumiChat() {
  const [state, store] = useAppStore();
  const location = useLocation();
  const messages = state.chatHistory;
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Read preChat from URL query params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const preChat = params.get("preChat");
    if (preChat) {
      // Send the prefilled text
      setTimeout(() => {
        handleSend(decodeURIComponent(preChat));
      }, 300);
      // Strip params from browser address bar
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [location.search]);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const getGreeting = () => {
    const hr = new Date().getHours();
    if (hr < 12) return "Bom dia";
    if (hr < 18) return "Boa tarde";
    return "Boa noite";
  };

  const deliverLumiResponse = (userPrompt: string) => {
    setIsTyping(true);

    // Dynamic responses selection in Portuguese
    let responseText = `Estou aqui com você, ${state.userName.split(" ")[0]}. Vamos sintonizar nossa energia por 10 segundos. Respire fundo...`;
    
    const lower = userPrompt.toLowerCase();
    if (lower.includes("refletir") || lower.includes("reflexão")) {
      responseText = "Para refletir, respire fundo. Qual área da sua vida pessoal ou profissional está precisando de maior clareza e acolhimento hoje?";
    } else if (lower.includes("meditar") || lower.includes("meditação")) {
      responseText = "Excelente escolha de hábito. Recomendo iniciarmos uma maravilhosa sessão de 'Foco Total' de 20 minutos com a frequência de regeneração de 528Hz. Vamos sintonizar?";
    } else if (lower.includes("desabafar") || lower.includes("cansado") || lower.includes("ansioso") || lower.includes("difícil")) {
      responseText = "Estou aqui para ouvir você sem julgamentos, de coração aberto. Pode colocar para fora tudo o que está pesando no seu peito. Respire e desabafe comigo.";
    } else if (lower.includes("ideias") || lower.includes("criatividade") || lower.includes("projeto")) {
      responseText = "A mente ativa e sintonizada gera grandes frutos. Qual ideia divina ou objetivo inspirador nós vamos expandir hoje?";
    } else if (lower.includes("sonho") || lower.includes("meta") || lower.includes("etapa") || lower.includes("quais etapas")) {
      responseText = `A clareza nas metas é o primeiro passo para o foco sagrado. Seu avanço está registrado na Constelação de Intenções. Vamos focar em cumprir a sua próxima etapa com calma e dedicação?`;
    } else if (lower.includes("ajuda") || lower.includes("quem é você")) {
      responseText = "Eu sou Cicluz Lumi, sua aliada de inteligência de vida. Ajudo você a rastrear canais de foco, planejar sonhos, monitorar sua frequência energética e manter a paz mental.";
    }

    setTimeout(() => {
      setIsTyping(false);
      store.addChatMessage("lumi", responseText);
    }, 1500); // 1.5s visual typing delay
  };

  const handleSend = (textToSend = inputText) => {
    if (!textToSend.trim()) return;

    store.addChatMessage("user", textToSend);
    setInputText("");
    deliverLumiResponse(textToSend);
  };

  const handleChipClick = (label: string) => {
    handleSend(label);
  };

  const isLight = state.theme === "light";

  return (
    <div className={`flex-1 flex flex-col justify-between py-6 px-6 bg-transparent relative min-h-screen transition-colors duration-500 ${
      isLight ? "text-slate-800" : "text-[#dde4e0]"
    }`}>
      {/* Background layer */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] bg-[radial-gradient(circle,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:25px_24px] z-0 animate-spin-slow" />

      {/* TopAppBar */}
      <header className="flex justify-between items-center z-10 w-full mb-4">
        <div className={`w-10 h-10 border rounded-full flex items-center justify-center ${
          isLight ? "border-black/10 bg-black/5" : "border-white/10 bg-white/5"
        }`}>
          <span className="material-symbols-outlined text-[#00F5D4] text-lg">spa</span>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-lumi font-mono text-[9px] tracking-widest uppercase leading-none mb-1">
            Sintonia Inteligente
          </p>
          <h1 className={`font-sans font-black text-xl tracking-tighter leading-none italic ${isLight ? "text-slate-950" : "text-white"}`} style={{ fontFamily: "'Helvetica Neue', system-ui, sans-serif" }}>
            CICLUZ <span className="text-[#00F5D4]">LUMI</span>
          </h1>
        </div>
        <div className={`w-10 h-10 border rounded-full flex items-center justify-center ${
          isLight ? "border-black/10 bg-black/5" : "border-white/10 bg-white/5"
        }`}>
          <span className={`material-symbols-outlined text-lg ${isLight ? "text-slate-700" : "text-white/70"}`}>settings</span>
        </div>
      </header>

      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col gap-4 py-4 z-10 max-h-[calc(100vh-270px)]">
        
        {/* Only show central welcome elements if there is only 1 message (initial Lumi hello state) */}
        {messages.length === 1 && !isTyping && (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <LumiOrb size="lg" />
            <h2 className={`font-display font-extrabold text-xl mt-4 ${isLight ? "text-slate-900" : "text-white"}`}>
              {getGreeting()}, {state.userName.split(" ")[0]}
            </h2>
            <p className={`font-sans text-xs mt-1.5 opacity-80 ${isLight ? "text-slate-600" : "text-on-surface-variant"}`}>
              O que está em você agora?
            </p>
          </div>
        )}

        {/* Bubble Messages */}
        <div className="space-y-4">
          {messages.map((m) => {
            const isLumi = m.sender === "lumi";
            return (
              <div 
                key={m.id} 
                className={`flex gap-3 max-w-[85%] animate-breath ${
                  isLumi ? "items-start text-left mr-auto" : "items-end text-left ml-auto flex-row-reverse"
                }`}
              >
                {isLumi && (
                  <div className="relative w-6 h-6 rounded-full bg-lumi flex items-center justify-center shadow-[0_0_10px_rgba(0,245,212,0.8)] scale-90 shrink-0">
                    <span className="material-symbols-outlined text-void text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
                  </div>
                )}
                
                <div 
                  className={`px-4 py-3 rounded-2xl relative ${
                    isLumi 
                      ? isLight
                        ? "bg-black/5 text-[#1C2523] border border-black/5 rounded-tl-[4px]"
                        : "bg-transparent text-white/90 border border-white/5 rounded-tl-[4px]" 
                      : isLight
                        ? "bg-[#00F5D4]/20 border border-[#00F5D4]/20 text-[#1C2523] rounded-tr-[4px] shadow-sm"
                        : "bg-[#121E1A]/80 border border-lumi/10 text-white rounded-tr-[4px] shadow-[0_0_15px_rgba(0,245,212,0.05)]"
                  }`}
                >
                  <p className="text-xs leading-relaxed">{m.texto}</p>
                  <span className={`text-[9px] block text-right mt-1 font-mono ${isLight ? "text-black/30" : "text-white/30"}`}>{m.timestamp}</span>
                </div>
              </div>
            );
          })}

          {/* Typing state dots */}
          {isTyping && (
            <div className="flex gap-3 max-w-[85%] items-start text-left mr-auto">
              <div className="relative w-6 h-6 rounded-full bg-lumi flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-void text-[14px]">spa</span>
              </div>
              <div className={`px-4 py-3 rounded-2xl rounded-tl-[4px] border flex items-center gap-1.5 h-9 ${
                isLight ? "bg-black/5 border-black/5" : "bg-[#121E1A]/40 border-white/5"
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-lumi animate-bounce" style={{ animationDelay: "0s" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-lumi animate-bounce" style={{ animationDelay: "0.2s" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-lumi animate-bounce" style={{ animationDelay: "0.4s" }} />
              </div>
            </div>
          )}
        </div>
        <div ref={messagesEndRef} />
      </div>

      {/* Footer Area: Chips + Custom Input */}
      <footer className="z-10 flex flex-col gap-4 mt-auto mb-10 w-full max-w-sm mx-auto">
        
        {/* Context Quick Chips */}
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar -mx-6 px-6 py-0.5">
          {["Refletir", "Meditar", "Desabafar", "Ideias"].map((chip) => (
            <button
              key={chip}
              onClick={() => handleChipClick(chip)}
              className={`px-4 py-2 border rounded-full text-xs font-semibold backdrop-blur-xl transition-all cursor-pointer whitespace-nowrap active:scale-95 ${
                isLight
                  ? "border-black/10 text-slate-800 hover:text-lumi hover:border-lumi/40 bg-white/70"
                  : "border-white/10 text-on-surface-variant hover:text-lumi hover:border-lumi/30 bg-[#121E1A]/70"
              }`}
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className={`relative flex items-center w-full h-14 border rounded-full px-4 gap-2.5 shadow-sm group ${
          isLight
            ? "bg-white/80 border-black/10 text-slate-800 shadow-[0_0_15px_rgba(0,0,0,0.05)]"
            : "bg-[rgba(20,28,26,0.90)] border-white/10 text-[#dde4e0] shadow-[0_0_20px_rgba(0,245,212,0.15)]"
        }`}>
          <button 
            type="button"
            onClick={() => handleSend("Me envie um conselho diário")} 
            className={`transition-colors p-1 ${isLight ? "text-slate-500 hover:text-lumi" : "text-on-surface-variant/70 hover:text-lumi"}`}
          >
            <span className="material-symbols-outlined text-xl">add</span>
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Escreva ou fale com Lumi..."
            className={`flex-1 bg-transparent border-none text-xs focus:ring-0 focus:outline-none ${
              isLight ? "text-slate-900 placeholder:text-slate-400" : "text-white placeholder:text-on-surface-variant/40"
            }`}
          />
          <button 
            type="button"
            onClick={() => handleSend("Simular comando de voz")} 
            className={`transition-colors p-1 ${isLight ? "text-slate-500 hover:text-lumi" : "text-on-surface-variant/70 hover:text-lumi"}`}
          >
            <span className="material-symbols-outlined text-xl">mic</span>
          </button>
          <button
            type="button"
            onClick={() => handleSend()}
            disabled={!inputText.trim()}
            className="text-void bg-gradient-to-tr from-lumi to-[#00dfc1] p-1.5 rounded-full flex items-center justify-center w-8 h-8 cursor-pointer select-none active:scale-90 transition-transform disabled:opacity-40 disabled:pointer-events-none"
          >
            <span className="material-symbols-outlined text-base font-bold shrink-0">send</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
