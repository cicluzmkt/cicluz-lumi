import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore, Evento, getTodayString } from "../store/useAppStore";
import GlassCard from "../components/GlassCard";

export default function Calendario() {
  const navigate = useNavigate();
  const [state, store] = useAppStore();

  // Navigation state (year & month: 0-indexed)
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());

  // Selected date to filter events (default to today)
  const [selectedDate, setSelectedDate] = useState(getTodayString());

  // Modal State for adding events
  const [isAddingEvent, setIsAddingEvent] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newStart, setNewTimeStart] = useState("09:00");
  const [newEnd, setNewTimeEnd] = useState("10:00");
  const [newType, setNewType] = useState<Evento["tipo"]>("Lumi");

  const monthNames = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  // Helper date generators for grid
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay(); // 0 is Sunday, 1 Monday, etc.

  // Calendar cells
  const emptyDays = Array.from({ length: firstDayOfWeek }, (_, i) => null);
  const monthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Month navigators
  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    store.addEvento({
      titulo: newTitle.trim(),
      inicio: newStart,
      fim: newEnd,
      tipo: newType,
      data: selectedDate, // Prefills with the currently selected calendar date!
    });
    // Reset form
    setNewTitle("");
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

  // Filter events by selected date and sort
  const filteredEventsForSelectedDate = state.eventos
    .filter((ev) => ev.data === selectedDate)
    .sort((a, b) => a.inicio.localeCompare(b.inicio));

  // Render display name for the header day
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
      {/* Background layer */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:24px_24px] z-0" />

      {/* TopAppBar */}
      <nav className="flex justify-between items-center z-10 w-full mb-6">
        <button 
          onClick={() => navigate("/vida")}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-black/5 dark:bg-white/5 border border-[var(--border)] cursor-pointer text-[var(--text-primary)] hover:border-[var(--color-lumi)]/30 active:scale-95 transition-all"
          id="calendar-back-btn"
          title="Voltar"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <h1 className="font-display font-extrabold text-base text-[var(--text-primary)]">Calendário</h1>
        
        {/* "+ Novo" Button on top right */}
        <button 
          onClick={() => setIsAddingEvent(true)}
          className="px-3.5 py-2 flex items-center gap-1.5 rounded-xl bg-[var(--color-brasa)] text-white hover:brightness-115 text-xs font-bold font-sans transition-all active:scale-95 cursor-pointer shadow-sm"
          id="calendar-add-top-btn"
        >
          <span className="material-symbols-outlined text-sm font-bold">add</span>
          Novo
        </button>
      </nav>

      {/* Main Container */}
      <main className="flex-1 flex flex-col gap-5 z-10 max-w-sm mx-auto w-full">
        
        {/* Month selector indicator row */}
        <div className="flex justify-between items-center bg-[var(--surface)] border border-[var(--border)] rounded-full px-5 py-3">
          <button 
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer w-8 h-8 flex items-center justify-center rounded-full hover:bg-[rgba(0,0,0,0.05)] dark:hover:bg-[rgba(255,255,255,0.05)]" 
            onClick={handlePrevMonth}
            id="prev-month-btn"
          >
            <span className="material-symbols-outlined text-lg">chevron_left</span>
          </button>
          <span className="font-display font-black text-xs text-[var(--text-primary)] tracking-wide uppercase">
            {monthNames[currentMonth]} {currentYear}
          </span>
          <button 
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer w-8 h-8 flex items-center justify-center rounded-full hover:bg-[rgba(0,0,0,0.05)] dark:hover:bg-[rgba(255,255,255,0.05)]" 
            onClick={handleNextMonth}
            id="next-month-btn"
          >
            <span className="material-symbols-outlined text-lg">chevron_right</span>
          </button>
        </div>

        {/* Monthly Calendar Grid */}
        <GlassCard className="p-4 border border-[var(--border)]" id="calendar-monthly-card">
          {/* Days labels */}
          <div className="grid grid-cols-7 gap-y-2 text-center text-[10px] font-black text-[var(--text-secondary)]/80 uppercase tracking-widest border-b border-[var(--border)] pb-2.5 mb-3.5">
            <span>D</span>
            <span>S</span>
            <span>T</span>
            <span>Q</span>
            <span>Q</span>
            <span>S</span>
            <span>S</span>
          </div>

          {/* Days Grid Numbers */}
          <div className="grid grid-cols-7 gap-y-2 text-center text-xs font-mono font-medium">
            {/* Pad calendar start offset */}
            {emptyDays.map((_, i) => (
              <span key={`empty-${i}`} className="opacity-0">1</span>
            ))}
            
            {monthDays.map((dayNum) => {
              const dayStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
              const isSelected = selectedDate === dayStr;
              const isTodayDate = getTodayString() === dayStr;
              
              // Find events on this day
              const dayEvents = state.eventos.filter((ev) => ev.data === dayStr);

              return (
                <div 
                  key={dayNum} 
                  className="flex flex-col items-center justify-center aspect-square"
                >
                  <button 
                    type="button"
                    onClick={() => setSelectedDate(dayStr)}
                    className={`w-8 h-8 rounded-full border flex flex-col items-center justify-center relative cursor-pointer transition-all duration-300 ${
                      isSelected 
                        ? "bg-[var(--color-lumi)] text-white font-extrabold border-[var(--color-lumi)] scale-105 shadow-[0_0_12px_rgba(0,245,212,0.3)] dark:shadow-[0_0_12px_rgba(0,245,212,0.15)]"
                        : isTodayDate
                          ? "bg-amber-500/10 text-[#E09000] dark:text-[#F5A623] border-[#E09000]/30 font-bold"
                          : "bg-transparent text-[var(--text-primary)] border-transparent hover:bg-black/5 dark:hover:bg-white/5 hover:border-[var(--border)]"
                    }`}
                    id={`calendar-day-btn-${dayNum}`}
                  >
                    <span>{dayNum}</span>
                    
                    {/* Dots indicator below day number */}
                    {dayEvents.length > 0 && (
                      <div className="absolute bottom-1.5 flex gap-0.5 justify-center mt-1">
                        {dayEvents.slice(0, 3).map((e) => {
                          const dotColors = {
                            Trabalho: "bg-red-500",
                            Saúde: "bg-amber-500",
                            Lumi: "bg-emerald-500",
                            Pessoal: "bg-blue-500",
                            outro: "bg-neutral-500",
                          };
                          return (
                            <span 
                              key={e.id} 
                              className={`w-0.5 h-0.5 rounded-full ${dotColors[e.tipo] || "bg-neutral-400"}`} 
                            />
                          );
                        })}
                      </div>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* Day Events Details Header */}
        <section className="flex flex-col gap-3" id="calendar-day-events-section">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] flex items-center gap-1.5 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-lumi)]" />
              Compromissos — {formatDateDisplay(selectedDate)}
            </h3>
          </div>

          <div className="flex flex-col gap-3">
            {filteredEventsForSelectedDate.length === 0 ? (
              <GlassCard className="p-7 flex flex-col items-center justify-center text-center gap-2 border-dashed border-[var(--border)] bg-transparent">
                <span className="material-symbols-outlined text-2xl text-[var(--text-muted)]">event_available</span>
                <p className="text-xs font-semibold text-[var(--text-muted)]">
                  Nenhum compromisso neste dia. Adicione um ✦
                </p>
              </GlassCard>
            ) : (
              filteredEventsForSelectedDate.map((ev) => {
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
                    id={`cal-event-${ev.id}`}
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
                        className="text-[var(--text-muted)] hover:text-[var(--color-brasa)] transition-colors p-1 flex items-center justify-center cursor-pointer active:scale-95"
                        id={`delete-cal-event-${ev.id}`}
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

      </main>

      {/* Add Event Modal Overlay */}
      {isAddingEvent && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-5 select-none animate-[fadeIn_0.3s_ease]"
          id="calendar-add-event-modal"
        >
          <div className="w-full max-w-[340px] glass-heavy rounded-2xl p-5 border border-[var(--border)] text-left flex flex-col gap-4 shadow-2xl relative">
            <div className="flex justify-between items-center border-b border-[var(--border)] pb-2.5">
              <h3 className="font-display font-black text-xs text-[var(--text-primary)] uppercase tracking-wide">
                ✦ Novo Evento ({formatDateDisplay(selectedDate)})
              </h3>
              <button 
                type="button" 
                onClick={() => setIsAddingEvent(false)}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-bold font-mono p-1 border border-[var(--border)] rounded-full w-6 h-6 flex items-center justify-center cursor-pointer active:scale-95 transition-all"
                id="cal-close-add-modal"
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
                  placeholder="Ex: Alinhamento Energético"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-black/10 dark:bg-white/5 border border-[var(--border)] rounded-xl px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-lumi)]"
                  id="cal-event-title-input"
                />
              </div>

              {/* Selected date readout */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[var(--text-secondary)]">Data Agendada</label>
                <input
                  type="text"
                  disabled
                  value={formatDateDisplay(selectedDate)}
                  className="w-full bg-neutral-200 dark:bg-neutral-800 opacity-60 border border-[var(--border)] rounded-xl px-3 py-2 text-xs text-[var(--text-primary)] pointer-events-none cursor-not-allowed"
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
                    id="cal-event-start-input"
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
                    id="cal-event-end-input"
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
                        id={`cal-event-type-btn-${t}`}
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
                  id="cal-cancel-add-event"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-xl bg-[var(--color-brasa)] text-white font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-all shadow-md active:scale-95 hover:brightness-110"
                  id="cal-save-add-event"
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
