import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppStore, Evento, getTodayString } from "../store/useAppStore";
import LumiOrb from "../components/LumiOrb";
import GlassCard from "../components/GlassCard";

export default function Vida() {
  const navigate = useNavigate();
  const [state, store] = useAppStore();
  const [isAddingEvent, setIsAddingEvent] = useState(false);

  // New event form state
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState(getTodayString());
  const [newStart, setNewTimeStart] = useState("09:00");
  const [newEnd, setNewTimeEnd] = useState("10:00");
  const [newType, setNewType] = useState<Evento["tipo"]>("Lumi");

  // Determine greeting dynamically based on current hour
  const getGreeting = () => {
    const hr = new Date().getHours();
    if (hr < 12) return "Bom dia";
    if (hr < 18) return "Boa tarde";
    return "Boa noite";
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    store.addEvento({
      titulo: newTitle.trim(),
      inicio: newStart,
      fim: newEnd,
      tipo: newType,
      data: newDate,
    });
    // Reset form
    setNewTitle("");
    setNewDate(getTodayString());
    setNewTimeStart("09:00");
    setNewTimeEnd("10:00");
    setNewType("Lumi");
    setIsAddingEvent(false);
  };

  const handleDeleteEvent = (id: string) => {
    if (window.confirm("Deseja realmente excluir este compromisso?")) {
      store.removeEvento(id);
    }
  };

  // Filter events of the day
  const todayStr = getTodayString();
  const todayEvents = state.eventos
    .filter((ev) => ev.data === todayStr)
    .sort((a, b) => a.inicio.localeCompare(b.inicio));

  // Render format for date displays: DD/MM/YYYY
  const formatDateDisplay = (dateStr: string) => {
    try {
      const [y, m, d] = dateStr.split("-");
      return `${d}/${m}/${y}`;
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="flex-1 flex flex-col pb-36 pt-6 px-6 bg-[var(--void)] relative min-h-screen text-[var(--text-primary)] transition-colors duration-500">
      {/* Sacred Geometry background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.02] bg-[radial-gradient(circle,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      {/* TopAppBar */}
      <header className="flex justify-between items-center z-10 w-full mb-6">
        <div className="flex items-center gap-3">
          <LumiOrb size="sm" />
          <div className="flex flex-col">
            <p className="text-lumi font-mono text-[9px] tracking-widest uppercase leading-none mb-1">
              Agente de Vida Inteligente
            </p>
            <h1 className="font-sans font-black text-2xl tracking-tighter leading-none italic text-[var(--text-primary)]" style={{ fontFamily: "'Helvetica Neue', system-ui, sans-serif" }}>
              CICLUZ <span className="text-[var(--color-lumi)] font-black">LUMI</span>
            </h1>
            <p className="font-sans text-[11px] text-[var(--text-secondary)] mt-1 font-medium">
              🌙 {getGreeting()}, {state.userName.split(" ")[0]}
            </p>
          </div>
        </div>

        {/* Calendar and Profile Buttons */}
        <div className="flex items-center gap-4">
          <Link 
            to="/vida/calendario" 
            className="relative text-[var(--text-primary)] hover:text-[var(--color-lumi)] transition-all flex items-center justify-center p-2 rounded-full bg-black/5 dark:bg-white/5 border border-[var(--border)] w-10 h-10 hover:border-[var(--color-lumi)]/30 active:scale-95"
            id="agenda-calendar-link"
          >
            <span className="material-symbols-outlined text-xl">calendar_today</span>
          </Link>
          <Link 
            to="/voce" 
            className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 border border-[var(--border)] overflow-hidden flex items-center justify-center hover:border-[var(--color-lumi)]/30 transition-all active:scale-95"
            id="agenda-profile-link"
          >
            <span className="material-symbols-outlined text-[var(--text-secondary)] text-xl">person</span>
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex flex-col gap-6 z-10">
        
        {/* Streak Card */}
        <GlassCard className="relative overflow-hidden flex flex-col gap-3 py-4" id="streak-card">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#F2A623] to-transparent opacity-80" />
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
              <span className="material-symbols-outlined text-[#F2A623] text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                local_fire_department
              </span>
            </div>
            <div>
              <h2 className="font-sans font-bold text-base text-[var(--text-primary)]">{state.streak} dias em foco</h2>
              <p className="font-sans text-[11px] text-[var(--text-secondary)] uppercase tracking-wide">Consecutivo</p>
            </div>
          </div>
          <div className="w-full bg-black/10 dark:bg-white/10 rounded-full h-1.5 mt-1 overflow-hidden">
            <div 
              className="bg-amber-500 h-1.5 rounded-full shadow-[0_0_8px_#F5A623]" 
              style={{ width: `${Math.min(state.streak * 10, 100)}%` }} 
            />
          </div>
        </GlassCard>

        {/* Energy Map (Chakras) */}
        <section className="flex flex-col gap-3" id="energy-map-section">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] ml-1 flex items-center gap-1.5 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brasa)]" /> Mapa de Energia
          </h3>
          <GlassCard className="py-5 flex justify-between items-center relative px-6">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-6 right-6 h-[1.5px] bg-[#3a4a46]/40 -translate-y-1/2 z-0" />
            
            {/* Nodes */}
            <div className="relative z-10 w-6 h-6 rounded-full bg-red-600 border-2 border-[var(--surface)] flex items-center justify-center shadow-[0_0_12px_#C0392B]" title="Muladhara" />
            <div className="relative z-10 w-4 h-4 rounded-full bg-black/5 dark:bg-white/5 border border-[var(--border)] flex items-center justify-center" />
            <div className="relative z-10 w-6 h-6 rounded-full bg-[#F1C40F] border-2 border-[var(--surface)] flex items-center justify-center shadow-[0_0_15px_#F1C40F] animate-breath" title="Manipura" />
            <div className="relative z-10 w-4 h-4 rounded-full bg-black/5 dark:bg-white/5 border border-[var(--border)] flex items-center justify-center" />
            <div className="relative z-10 w-6 h-6 rounded-full bg-blue-500 border-2 border-[var(--surface)] flex items-center justify-center shadow-[0_0_12px_#2980B9]" title="Vishuddha" />
            <div className="relative z-10 w-4 h-4 rounded-full bg-black/5 dark:bg-white/5 border border-[var(--border)] flex items-center justify-center" />
            <div className="relative z-10 w-6 h-6 rounded-full bg-purple-400 border-2 border-[var(--surface)] flex items-center justify-center shadow-[0_0_12px_#D7BDE2]" title="Sahasrara" />
          </GlassCard>
        </section>

        {/* Lumi Active Suggestion */}
        <div className="glass-heavy rounded-xl p-4 relative overflow-hidden flex items-center gap-4 border border-[var(--color-lumi)]/25 shadow-[0_0_25px_rgba(0,245,212,0.1)] animate-[pulse_5s_ease-in-out_infinite]" id="suggestion-banner">
          <div className="w-12 h-12 rounded-full bg-[var(--color-lumi)]/15 flex items-center justify-center text-[var(--color-lumi)] border border-[var(--color-lumi)]/25 shrink-0 animate-breath">
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              spa
            </span>
          </div>
          <div className="flex-1">
            <h3 className="font-sans font-bold text-sm text-[var(--color-lumi)] uppercase tracking-wider">Momento Lumi</h3>
            <p className="text-xs text-[var(--text-secondary)] leading-snug mt-0.5">
              Sua energia solar está alta. Que tal uma sessão de foco de 45 minutos no LCD?
            </p>
          </div>
          <button 
            onClick={() => navigate("/foco/sessao")}
            className="w-10 h-10 rounded-full bg-[var(--color-lumi)]/10 flex items-center justify-center text-[var(--color-lumi)] border border-[var(--color-lumi)]/30 hover:bg-[var(--color-lumi)]/20 transition-all shadow-[0_0_15px_rgba(0,245,212,0.2)] shrink-0 active:scale-90 cursor-pointer"
            id="start-foco-suggestion"
          >
            <span className="material-symbols-outlined text-lg">play_arrow</span>
          </button>
        </div>

        {/* Agenda Section */}
        <section className="flex flex-col gap-3" id="agenda-section">
          <div className="flex justify-between items-center ml-1">
            <h3 className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] flex items-center gap-1.5 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-foco)]" /> Agenda de Hoje
            </h3>
            <button 
              onClick={() => setIsAddingEvent(true)} 
              className="text-xs font-semibold text-[var(--color-brasa)] hover:brightness-110 flex items-center gap-1 transition-all active:scale-95 cursor-pointer"
              id="add-event-trigger"
            >
              <span className="material-symbols-outlined text-sm font-bold">add</span> 
              Adicionar
            </button>
          </div>

          {/* Event list */}
          <div className="flex flex-col gap-3" id="event-list-container">
            {todayEvents.length === 0 ? (
              <GlassCard className="p-8 flex flex-col items-center justify-center text-center gap-2 border-dashed border-[var(--border)] bg-transparent">
                <span className="material-symbols-outlined text-3xl text-[var(--text-muted)]">event_busy</span>
                <p className="text-xs font-semibold text-[var(--text-muted)]">
                  Nenhum compromisso hoje. Adicione um ✦
                </p>
              </GlassCard>
            ) : (
              todayEvents.map((ev) => {
                const colors = {
                  Trabalho: { bar: "bg-[#D44A28]", text: "text-[#D44A28]", border: "border-[#D44A28]/20" },
                  Saúde: { bar: "bg-[#E09000]", text: "text-[#E09000]", border: "border-[#E09000]/20" },
                  Lumi: { bar: "bg-[#00B89C]", text: "text-[#00B89C]", border: "border-[#00B89C]/20" },
                  Pessoal: { bar: "bg-[#2868B8]", text: "text-[#2868B8]", border: "border-[#2868B8]/20" },
                  outro: { bar: "bg-neutral-500", text: "text-neutral-500", border: "border-neutral-500/20" }
                };
                const style = colors[ev.tipo] || colors.outro;

                return (
                  <div 
                    key={ev.id} 
                    className={`glass-panel rounded-xl p-3.5 relative overflow-hidden flex items-center justify-between border ${style.border}`}
                    id={`event-item-${ev.id}`}
                  >
                    <div className={`absolute left-0 top-0 bottom-0 w-1 ${style.bar}`} />
                    <div className="flex flex-col ml-1.5">
                      <span className="font-sans font-bold text-sm text-[var(--text-primary)]">{ev.titulo}</span>
                      <span className="font-mono text-[10px] text-[var(--text-secondary)] mt-0.5">
                        {ev.inicio} - {ev.fim}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-[9px] px-2 py-0.5 rounded-full ${style.bar}/10 ${style.text} font-bold uppercase tracking-wider border ${style.border}`}>
                        {ev.tipo}
                      </span>
                      <button 
                        onClick={() => handleDeleteEvent(ev.id)}
                        className="text-[var(--text-muted)] hover:text-[var(--color-brasa)] transition-colors p-1 flex items-center justify-center cursor-pointer active:scale-90"
                        id={`delete-event-${ev.id}`}
                        title="Deletar compromisso"
                      >
                        <span className="material-symbols-outlined text-base">delete</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Quick Sessions */}
        <section className="flex flex-col gap-3" id="quick-sessions-section">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] ml-1 flex items-center gap-1.5 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-sonhos)]" /> Sessões Rápidas
          </h3>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-1.5 -mx-6 px-6">
            
            {/* Meditação */}
            <div 
              onClick={() => navigate("/foco")}
              className="flex-shrink-0 w-36 h-44 rounded-2xl relative overflow-hidden flex flex-col justify-end p-3.5 group cursor-pointer border border-white/5 active:scale-95 transition-all shadow-[0_4px_15px_rgba(0,0,0,0.5)]"
              id="quick-meditacao"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#8E44AD]/40 to-void z-0" />
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay transition-opacity group-hover:opacity-40" 
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1518241353330-0f7941c2d1b7?q=80&w=400')` }}
              />
              <div className="relative z-10">
                <span className="material-symbols-outlined text-white text-xl mb-1.5" style={{ fontVariationSettings: "'FILL' 1" }}>self_improvement</span>
                <h4 className="font-sans font-bold text-sm text-white leading-tight">Meditação</h4>
                <p className="font-mono text-[10px] text-white/70 mt-0.5">10 min</p>
              </div>
            </div>

            {/* Check-in */}
            <div 
              onClick={() => navigate("/foco")}
              className="flex-shrink-0 w-36 h-44 rounded-2xl relative overflow-hidden flex flex-col justify-end p-3.5 group cursor-pointer border border-white/5 active:scale-95 transition-all shadow-[0_4px_15px_rgba(0,0,0,0.5)]"
              id="quick-checkin"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00F5D4]/20 to-void z-0" />
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay transition-opacity group-hover:opacity-40" 
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=400')` }}
              />
              <div className="relative z-10">
                <span className="material-symbols-outlined text-white text-xl mb-1.5" style={{ fontVariationSettings: "'FILL' 1" }}>done_all</span>
                <h4 className="font-sans font-bold text-sm text-white leading-tight">Check-in</h4>
                <p className="font-mono text-[10px] text-white/70 mt-0.5">5 min</p>
              </div>
            </div>

            {/* Sonhos */}
            <div 
              onClick={() => navigate("/sonhos")}
              className="flex-shrink-0 w-36 h-44 rounded-2xl relative overflow-hidden flex flex-col justify-end p-3.5 group cursor-pointer border border-white/5 active:scale-95 transition-all shadow-[0_4px_15px_rgba(0,0,0,0.5)]"
              id="quick-sonhos"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#F5A623]/20 to-void z-0" />
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay transition-opacity group-hover:opacity-40" 
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400')` }}
              />
              <div className="relative z-10">
                <span className="material-symbols-outlined text-white text-xl mb-1.5" style={{ fontVariationSettings: "'FILL' 1" }}>nights_stay</span>
                <h4 className="font-sans font-bold text-sm text-white leading-tight">Sonhos</h4>
                <p className="font-mono text-[10px] text-white/70 mt-0.5">15 min</p>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Add Event Modal Overlay */}
      {isAddingEvent && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-5 select-none"
          id="add-event-modal"
        >
          <div className="w-full max-w-[340px] glass-heavy rounded-2xl p-5 border border-[var(--border)] text-left flex flex-col gap-4 shadow-2xl relative animate-[fadeIn_0.3s_ease]">
            <div className="flex justify-between items-center border-b border-[var(--border)] pb-2.5">
              <h3 className="font-display font-black text-sm text-[var(--text-primary)] uppercase tracking-wide">
                ✦ Novo Evento
              </h3>
              <button 
                type="button" 
                onClick={() => setIsAddingEvent(false)}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-bold font-mono p-1 border border-[var(--border)] rounded-full w-6 h-6 flex items-center justify-center cursor-pointer active:scale-95 transition-all"
                id="close-add-modal"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddEvent} className="flex flex-col gap-4">
              {/* Título */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[var(--text-secondary)]">Título do Evento *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Reunião Criativa"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-black/10 dark:bg-white/5 border border-[var(--border)] rounded-xl px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-lumi)]"
                  id="event-title-input"
                />
              </div>

              {/* Data (date picker) */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[var(--text-secondary)]">Data</label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full bg-black/10 dark:bg-white/5 border border-[var(--border)] rounded-xl px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-lumi)]"
                  id="event-date-input"
                />
              </div>

              {/* Horários */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-[var(--text-secondary)] block mb-0.5">Início</label>
                  <input
                    type="time"
                    required
                    value={newStart}
                    onChange={(e) => setNewTimeStart(e.target.value)}
                    className="bg-black/10 dark:bg-white/5 border border-[var(--border)] rounded-xl px-2 py-2 w-full text-center text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-lumi)]"
                    id="event-start-input"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-[var(--text-secondary)] block mb-0.5">Fim</label>
                  <input
                    type="time"
                    required
                    value={newEnd}
                    onChange={(e) => setNewTimeEnd(e.target.value)}
                    className="bg-black/10 dark:bg-white/5 border border-[var(--border)] rounded-xl px-2 py-2 w-full text-center text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-lumi)]"
                    id="event-end-input"
                  />
                </div>
              </div>

              {/* Tipo */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-[var(--text-secondary)]">Tipo de Compromisso</label>
                <div className="grid grid-cols-5 gap-1.5 text-[10px] font-bold">
                  {(["Trabalho", "Saúde", "Lumi", "Pessoal", "outro"] as const).map((t) => {
                    const dots = {
                      Trabalho: { dot: "🔴", label: "Trab.", activeBg: "bg-red-500/15 border-red-500 text-red-500" },
                      Saúde: { dot: "🟡", label: "Saúde", activeBg: "bg-amber-500/15 border-amber-500 text-amber-500" },
                      Lumi: { dot: "🟢", label: "Lumi", activeBg: "bg-emerald-500/15 border-emerald-500 text-emerald-500" },
                      Pessoal: { dot: "🔵", label: "Pes.", activeBg: "bg-blue-500/15 border-blue-500 text-blue-500" },
                      outro: { dot: "⚪", label: "Outro", activeBg: "bg-neutral-500/15 border-neutral-500 text-neutral-500" },
                    };
                    const item = dots[t];
                    const isSelected = newType === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setNewType(t)}
                        className={`py-2 rounded-lg border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                          isSelected 
                            ? `${item.activeBg} font-black scale-105 shadow-sm` 
                            : "bg-black/5 dark:bg-white/5 border-[var(--border)] text-[var(--text-secondary)] hover:bg-black/10 dark:hover:bg-white/10"
                        }`}
                        id={`event-type-btn-${t}`}
                      >
                        <span className="text-[11px]">{item.dot}</span>
                        <span className="scale-90">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddingEvent(false)}
                  className="flex-1 py-3.5 rounded-xl border border-[var(--border)] bg-black/5 hover:bg-black/10 dark:hover:bg-white/5 text-[var(--text-secondary)] font-bold text-xs uppercase tracking-wide cursor-pointer transition-all active:scale-95"
                  id="cancel-add-event"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-xl bg-[var(--color-brasa)] text-white font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-all shadow-md active:scale-95 hover:brightness-110"
                  id="save-add-event"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
