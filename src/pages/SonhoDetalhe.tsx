import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppStore, Dream } from "../store/useAppStore";
import GlassCard from "../components/GlassCard";

const CATEGORIAS_LIST = [
  { val: "Espiritual ✨", chakra: "third-eye", color: "#9B59B6", icon: "spa", bg: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400" },
  { val: "Carreira 💼", chakra: "solar", color: "#F1C40F", icon: "work", bg: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=400" },
  { val: "Saúde 💚", chakra: "heart", color: "#27AE60", icon: "favorite", bg: "https://images.unsplash.com/photo-1518241353330-0f7941c2d1b7?q=80&w=400" },
  { val: "Relacionamentos 💛", chakra: "sacral", color: "#E67E22", icon: "diversity_3", bg: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=400" },
  { val: "Financeiro 💰", chakra: "root", color: "#C0392B", icon: "payments", bg: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=400" },
  { val: "Criatividade 🎨", chakra: "throat", color: "#2980B9", icon: "palette", bg: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=400" }
] as const;

export default function SonhoDetalhe() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [state, store] = useAppStore();

  const [isEditing, setIsEditing] = useState(false);
  const [isAddingMarco, setIsAddingMarco] = useState(false);
  
  // Edit Form Fields
  const [editTitle, setEditTitle] = useState("");
  const [editCategory, setEditCategory] = useState<typeof CATEGORIAS_LIST[number]["val"]>("Espiritual ✨");
  const [editTargetDate, setEditTargetDate] = useState("");
  const [editDescricao, setEditDescricao] = useState("");

  // New Goal Inline input
  const [newMarcoText, setNewMarcoText] = useState("");

  const dream = state.dreams.find((d) => d.id === id);

  if (!dream) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-[var(--void)] min-h-screen text-[var(--text-primary)]">
        <span className="material-symbols-outlined text-[48px] text-[var(--color-lumi)] animate-pulse">spa</span>
        <h2 className="font-display font-bold text-lg mt-4 text-[var(--text-primary)]">Sonho não localizado</h2>
        <button 
          onClick={() => navigate("/sonhos")}
          className="mt-6 px-6 py-2.5 bg-[#00F5D4] text-black rounded-full text-xs font-bold font-sans uppercase active:scale-95 transition-all cursor-pointer shadow-md"
        >
          Voltar para Sonhos
        </button>
      </div>
    );
  }

  // Auto populate values when editing opens
  const startEditing = () => {
    setEditTitle(dream.titulo);
    setEditCategory(dream.categoria || "Espiritual ✨");
    setEditTargetDate(dream.conquistarData);
    setEditDescricao(dream.descricao || "");
    setIsEditing(true);
  };

  const handleSaveDreamEdits = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTitle.trim()) return;

    const chosen = CATEGORIAS_LIST.find(c => c.val === editCategory) || CATEGORIAS_LIST[0];

    store.updateDream(dream.id, {
      titulo: editTitle.trim(),
      categoria: editCategory,
      chakra: chosen.chakra,
      conquistarData: editTargetDate.trim(),
      photoUrl: chosen.bg,
      iconName: chosen.icon,
      descricao: editDescricao.trim() || undefined
    });

    setIsEditing(false);
  };

  const handleDeleteDream = () => {
    if (window.confirm(`Deseja realmente arquivar e excluir o sonho "${dream.titulo}"?`)) {
      store.removeDream(dream.id);
      navigate("/sonhos");
    }
  };

  const handleToggleMarco = (itemId: string) => {
    store.toggleChecklistItem(dream.id, itemId);
    if (store.addXP) {
      // Reward 15 XP for milestones checked (Bloco 9a)
      store.addXP(15);
    }
  };

  const handleAddMarcoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMarcoText.trim()) return;

    store.addChecklistItem(dream.id, newMarcoText.trim());
    setNewMarcoText("");
    setIsAddingMarco(false);
  };

  // Chat integration with Lumi prefilled context
  const handleTalkToLumi = () => {
    const pText = `Oi Lumi, quero conversar especificamente sobre o meu sonho: "${dream.titulo}" (${dream.categoria || "Geral"}). Atualmente completei ${dream.progresso}% das minhas etapas. Como posso acelerar o meu foco?`;
    navigate(`/lumi?preChat=${encodeURIComponent(pText)}`);
  };

  // Progress calculations
  const totalMarcos = dream.checklist.length;
  const concluidoMarcos = dream.checklist.filter(m => m.concluido).length;

  const currentCategory = CATEGORIAS_LIST.find(c => c.val === dream.categoria) || CATEGORIAS_LIST[0];
  const themeHexColor = currentCategory.color;

  return (
    <div className="flex-1 flex flex-col pb-36 bg-[var(--void)] relative min-h-screen text-[var(--text-primary)] transition-colors duration-500">
      {/* Background radial effects */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full opacity-[0.02] bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:24px_24px]" />

      {/* Hero Header with dynamic image bg representation */}
      <header className="relative w-full h-[180px] overflow-hidden">
        <div className="absolute inset-0 bg-[#0B1210]/50 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--void)] via-transparent to-transparent z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
          style={{ backgroundImage: `url('${dream.photoUrl}')` }}
        />
        
        {/* Navigation arrow top left */}
        <div className="absolute top-6 left-6 z-20">
          <button 
            onClick={() => navigate("/sonhos")}
            className="flex items-center gap-1 text-white hover:text-amber-400 transition-colors p-2 rounded-full bg-black/35 backdrop-blur-md active:scale-95"
            id="back-to-constellation-btn"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          </button>
        </div>

        {/* Categories indicator top right */}
        {dream.categoria && (
          <div className="absolute top-6 right-6 z-20">
            <span className="text-[10px] font-black tracking-widest uppercase px-3 py-1 bg-black/45 backdrop-blur-md border border-white/10 rounded-full text-white">
              {dream.categoria}
            </span>
          </div>
        )}

        {/* Title text */}
        <div className="absolute bottom-4 left-6 right-6 z-20 text-left flex flex-col justify-end">
          <span className="font-mono text-[9px] text-[#F5A623] tracking-widest uppercase font-black">Meta Solene</span>
          <h1 className="font-sans font-black text-2xl text-white tracking-tighter leading-tight drop-shadow-md">
            {dream.titulo}
          </h1>
        </div>
      </header>

      {/* MAIN CONTAINER CONTENT */}
      <main className="px-6 mt-6 flex flex-col gap-5 max-w-sm mx-auto w-full z-10">

        {isEditing ? (
          /* FORMULARIO DE EDIÇÃO DO SONHO */
          <GlassCard className="p-5 border border-amber-500/20 flex flex-col gap-4 text-left">
            <h3 className="text-xs font-black text-[var(--color-sonhos)] uppercase tracking-widest">Editar Intenção</h3>
            <form onSubmit={handleSaveDreamEdits} className="flex flex-col gap-4 text-xs">
              <div className="flex flex-col gap-1.5">
                <label className="font-semibold text-[var(--text-secondary)]">Título do Sonho</label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full bg-black/10 dark:bg-white/5 border border-[var(--border)] rounded-xl px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-sonhos)]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-semibold text-[var(--text-secondary)]">Categoria</label>
                <select
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value as typeof CATEGORIAS_LIST[number]["val"])}
                  className="w-full bg-black/10 dark:bg-white/5 border border-[var(--border)] rounded-xl px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-sonhos)] cursor-pointer"
                >
                  {CATEGORIAS_LIST.map(c => (
                    <option key={c.val} value={c.val}>{c.val}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-semibold text-[var(--text-secondary)]">Data Limite / Concluir em</label>
                <input
                  type="text"
                  value={editTargetDate}
                  onChange={(e) => setEditTargetDate(e.target.value)}
                  placeholder="Ex: Dezembro 2026"
                  className="w-full bg-black/10 dark:bg-white/5 border border-[var(--border)] rounded-xl px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-sonhos)]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-semibold text-[var(--text-secondary)]">Intenção / Propósito</label>
                <textarea
                  value={editDescricao}
                  onChange={(e) => setEditDescricao(e.target.value)}
                  rows={3}
                  className="w-full bg-black/10 dark:bg-white/5 border border-[var(--border)] rounded-xl px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-sonhos)] resize-none"
                />
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 py-3 border border-[var(--border)] font-bold text-[10px] uppercase rounded-xl hover:bg-black/5 dark:hover:bg-white/5"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-[var(--color-sonhos)] text-black font-extrabold text-[10px] uppercase rounded-xl hover:brightness-110 active:scale-95"
                >
                  Salvar
                </button>
              </div>
            </form>
          </GlassCard>
        ) : (
          /* PADRÃO: VISÃO DETALHADA DO SONHO */
          <>
            {/* Description & metadata */}
            {dream.descricao && (
              <GlassCard className="p-4 border border-[var(--border)] text-left flex flex-col gap-1.5">
                <h4 className="font-mono text-[9px] font-black uppercase tracking-widest text-[var(--text-muted)]">O Propósito</h4>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed italic">
                  "{dream.descricao}"
                </p>
              </GlassCard>
            )}

            {/* Circular Ring Progress + Numerical Readout */}
            <section className="flex items-center gap-4 bg-black/5 dark:bg-white/5 border border-[var(--border)] rounded-2xl p-4.5 text-left relative overflow-hidden">
              <div className="relative w-[70px] h-[70px] shrink-0 flex items-center justify-center">
                {/* SVG Ring represent */}
                <svg className="absolute inset-0 w-full h-full transform -rotate-90 pointer-events-none" viewBox="0 0 40 40">
                  <circle className="text-black/15 dark:text-white/10" cx="20" cy="20" fill="transparent" r="18" stroke="currentColor" strokeWidth="2.5" />
                  <circle 
                    cx="20" 
                    cy="20" 
                    fill="transparent" 
                    r="18" 
                    stroke={themeHexColor} 
                    strokeWidth="3" 
                    strokeDasharray="113" 
                    strokeDashoffset={113 * (1 - dream.progresso / 100)} 
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                </svg>
                <span className="font-mono text-xs font-black relative z-10 text-[var(--text-primary)]">{dream.progresso}%</span>
              </div>
              
              <div className="flex flex-col gap-1">
                <span className="font-sans font-black text-[13.5px] leading-tight">Progresso Geral</span>
                <span className="text-[11px] text-[var(--text-secondary)] font-medium leading-none">
                  {concluidoMarcos} de {totalMarcos} marcos concluídos
                </span>
                <span className="text-[10px] text-[#F5A623] font-bold mt-1 uppercase tracking-wide flex items-center gap-1">
                  <span className="material-symbols-outlined text-[12px]">schedule</span>
                  {dream.restantes} dias restantes · alvo {dream.conquistarData}
                </span>
              </div>
            </section>

            {/* BARRA DE PROGRESSO MARCOS */}
            <div className="w-full flex flex-col gap-1 px-1">
              <div className="flex justify-between items-center text-[10px] font-bold text-[var(--text-secondary)] uppercase">
                <span>Marcos Concluídos</span>
                <span>{concluidoMarcos} / {totalMarcos}</span>
              </div>
              <div className="w-full h-2 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${dream.progresso}%`, backgroundColor: themeHexColor, boxShadow: `0 0 8px ${themeHexColor}80` }}
                />
              </div>
            </div>

            {/* LISTA DE MARCOS EDITÁVEIS */}
            <GlassCard className="p-5 border border-[var(--border)]">
              <h3 className="font-sans font-black text-sm text-[var(--text-primary)] mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#F5A623] text-lg font-bold">check_box</span>
                Etapas & Marcos
              </h3>

              <div className="flex flex-col gap-3 text-left">
                {dream.checklist.length === 0 ? (
                  <p className="text-xs text-[var(--text-disabled)] italic text-center py-2">
                    Nenhum marco cadastrado. Adicione um abaixo ✦
                  </p>
                ) : (
                  dream.checklist.map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => handleToggleMarco(item.id)}
                      className="flex items-start gap-3.5 cursor-pointer select-none group"
                      id={`marco-item-${item.id}`}
                    >
                      <div className={`w-[18px] h-[18px] mt-0.5 rounded border flex items-center justify-center shrink-0 transition-all ${
                        item.concluido
                          ? "bg-amber-500/10 border-[#F5A623] text-[#F5A623]"
                          : "border-black/25 dark:border-white/20 bg-black/5 dark:bg-white/5 group-hover:border-[#F5A623]/40"
                      }`}>
                        {item.concluido && (
                          <span className="material-symbols-outlined text-[13px] font-bold">check</span>
                        )}
                      </div>
                      <span className={`text-xs flex-1 transition-colors leading-snug ${
                        item.concluido
                          ? "text-zinc-500 line-through decoration-zinc-500/50"
                          : "text-[var(--text-primary)] group-hover:text-[#F5A623]"
                      }`}>
                        {item.texto}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {/* Adicionar Marco form inline */}
              {isAddingMarco ? (
                <form onSubmit={handleAddMarcoSubmit} className="flex gap-2 mt-4 animate-breath">
                  <input
                    type="text"
                    required
                    placeholder="Nome do próximo marco..."
                    value={newMarcoText}
                    onChange={(e) => setNewMarcoText(e.target.value)}
                    className="flex-1 bg-black/10 dark:bg-white/5 border border-[var(--border)] rounded-xl px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[#F5A623]"
                    id="new-marco-input-field"
                  />
                  <button 
                    type="submit"
                    className="px-4 py-2 bg-[var(--color-sonhos)] text-black rounded-xl text-xs font-black uppercase tracking-wider active:scale-95"
                    id="submit-inline-marco-btn"
                  >
                    Salvar
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setIsAddingMarco(true)}
                  className="mt-4 w-full py-2.5 rounded-xl border border-dashed border-[var(--border)] text-[var(--text-secondary)] hover:text-[#F5A623] hover:border-[#F5A623]/40 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                  id="add-marco-trigger-btn"
                >
                  <span className="material-symbols-outlined text-sm font-bold">add</span>
                  Adicionar Marco
                </button>
              )}
            </GlassCard>

            {/* NOTA DA LUMI AMBIENTAL */}
            <div className="bg-[#161d1b]/40 border border-[#F5A623]/20 rounded-xl p-4 flex items-start gap-4 shadow-sm text-left relative overflow-hidden animate-[pulse_6s_ease-in-out_infinite]" id="lumi-dream-note-card">
              <div className="w-[15px] h-[15px] rounded-full bg-[#00F5D4] border border-[#00F5D4]/40 shrink-0 shadow-[0_0_12px_#00F5D4] animate-breath mt-0.5" />
              <div>
                <span className="font-mono text-[9px] text-[var(--color-lumi)] font-bold uppercase tracking-widest block mb-0.5">Nota da Lumi</span>
                <p className="font-sans text-[11.5px] italic text-[var(--text-secondary)] leading-relaxed">
                  "Continue assim, {state.userName.split(" ")[0]}. Você está {dream.progresso}% mais perto do seu sonho de {dream.titulo}."
                </p>
              </div>
            </div>

            {/* CHAT INTEGRATION ACTION BUTTON */}
            <button 
              onClick={handleTalkToLumi}
              className="w-full py-3.5 mt-1 border border-[var(--color-lumi)]/30 bg-[var(--color-lumi)]/5 hover:bg-[var(--color-lumi)]/10 text-[var(--color-lumi)] rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98] cursor-pointer"
              id="talk-lumi-about-dream-btn"
            >
              <span className="material-symbols-outlined text-base">forum</span>
              Falar com Lumi sobre este sonho
            </button>

            {/* BACK / ACTIONS FOOTER BAR */}
            <div className="grid grid-cols-2 gap-3.5 pt-2">
              <button 
                onClick={startEditing}
                className="py-3.5 border border-amber-500/20 hover:bg-amber-500/5 text-[#F5A623] rounded-xl font-bold text-[10.5px] uppercase tracking-wider cursor-pointer active:scale-95 transition-all"
                id="edit-dream-btn"
              >
                Editar Sonho
              </button>
              <button 
                onClick={handleDeleteDream}
                className="py-3.5 bg-red-600/10 hover:bg-red-600/20 text-red-500 border border-red-500/10 rounded-xl font-bold text-[10.5px] uppercase tracking-wider cursor-pointer active:scale-95 transition-all"
                id="delete-dream-btn"
              >
                Excluir Sonho
              </button>
            </div>
          </>
        )}

      </main>
    </div>
  );
}
