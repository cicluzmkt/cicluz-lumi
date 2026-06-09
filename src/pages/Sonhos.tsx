import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore, Dream } from "../store/useAppStore";
import GlassCard from "../components/GlassCard";

const CATEGORIAS = [
  { val: "Espiritual ✨", chakra: "third-eye", color: "#9B59B6", icon: "spa", bg: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400" },
  { val: "Carreira 💼", chakra: "solar", color: "#F1C40F", icon: "work", bg: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=400" },
  { val: "Saúde 💚", chakra: "heart", color: "#27AE60", icon: "favorite", bg: "https://images.unsplash.com/photo-1518241353330-0f7941c2d1b7?q=80&w=400" },
  { val: "Relacionamentos 💛", chakra: "sacral", color: "#E67E22", icon: "diversity_3", bg: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=400" },
  { val: "Financeiro 💰", chakra: "root", color: "#C0392B", icon: "payments", bg: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=400" },
  { val: "Criatividade 🎨", chakra: "throat", color: "#2980B9", icon: "palette", bg: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=400" }
] as const;

export default function Sonhos() {
  const navigate = useNavigate();
  const [state, store] = useAppStore();
  
  // Custom Form controls
  const [isAdding, setIsAdding] = useState(false);
  const [titulo, setTitulo] = useState("");
  const [categoria, setCategoria] = useState<typeof CATEGORIAS[number]["val"]>("Espiritual ✨");
  const [prazo, setPrazo] = useState(() => {
    const nextYear = new Date();
    nextYear.setFullYear(nextYear.getFullYear() + 1);
    return nextYear.toISOString().split("T")[0];
  });
  const [marcosCount, setMarcosCount] = useState(3);
  const [descricao, setDescricao] = useState("");

  const handleAddDream = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo.trim()) return;

    const chosenCat = CATEGORIAS.find(c => c.val === categoria) || CATEGORIAS[0];
    
    // Calculate remaining days
    const diffTime = Math.abs(new Date(prazo).getTime() - new Date().getTime());
    const restantes = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 30;

    // Create default items based on milestones slider
    const checklist = Array.from({ length: marcosCount }, (_, i) => ({
      id: `${i+1}`,
      texto: `Etapa ${i+1}: Definir marcos para ${titulo}`,
      concluido: false
    }));

    // Formatted target date display
    const dateObj = new Date(prazo + "T00:00:00");
    const mNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
    const conquistarData = `${mNames[dateObj.getMonth()]} ${dateObj.getFullYear()}`;

    store.addDream({
      titulo: titulo.trim(),
      progresso: 0,
      restantes,
      chakra: chosenCat.chakra,
      conquistarData,
      photoUrl: chosenCat.bg,
      iconName: chosenCat.icon,
      categoria,
      descricao: descricao.trim() || undefined,
      checklist
    });

    // Award XP
    if (store.addXP) {
      // Reward 20 XP for creating a goal (Bloco 9a)
      store.addXP(20);
    }

    // Reset Form
    setTitulo("");
    setMarcosCount(3);
    setDescricao("");
    setIsAdding(false);
  };

  // Define dynamic positions for our beautiful Constellation Map
  const centerX = 150;
  const centerY = 110;
  const mapRadius = 72;

  return (
    <div className="flex-1 flex flex-col pb-36 pt-6 px-6 bg-[var(--void)] relative min-h-screen text-[var(--text-primary)] transition-colors duration-500">
      {/* Background Layer */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:24px_24px] z-0" />

      {/* TopAppBar */}
      <nav className="flex justify-between items-center z-10 w-full mb-6">
        <button 
          onClick={() => navigate("/vida")}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--color-lumi)]/35 active:scale-95 transition-all"
          id="dreams-back-btn"
        >
          <span className="material-symbols-outlined font-semibold">arrow_back</span>
        </button>
        <div className="flex flex-col items-center">
          <p className="text-[var(--color-sonhos)] font-mono text-[9px] tracking-widest uppercase leading-none mb-1">
            Constelação de Intenções
          </p>
          <h1 className="font-sans font-black text-xl tracking-tighter leading-none italic text-[var(--text-primary)]" style={{ fontFamily: "'Helvetica Neue', system-ui, sans-serif" }}>
            SONHOS & METAS
          </h1>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-sonhos)]/10 border border-[var(--color-sonhos)]/30 text-[var(--color-sonhos)] scale-95 active:scale-90 transition-all cursor-pointer hover:bg-[var(--color-sonhos)]/20 shadow-[0_0_15px_rgba(245,166,35,0.15)]"
          id="new-dream-top-btn"
          title="Novo Sonho"
        >
          <span className="material-symbols-outlined font-bold">{isAdding ? "close" : "add"}</span>
        </button>
      </nav>

      <main className="flex-grow flex flex-col gap-6 z-10 relative">

        {/* 4a. FORMULÁRIO PARA CRIAR NOVO SONHO */}
        {isAdding && (
          <GlassCard className="p-5 border border-[var(--color-sonhos)]/20 flex flex-col gap-4 animate-breath duration-300" id="add-dream-form-card">
            <h3 className="font-sans font-black text-sm text-[var(--color-sonhos)] uppercase tracking-wider flex items-center gap-1.5">
              <span>✦</span> NOVO SONHO ATIVO
            </h3>
            
            <form onSubmit={handleAddDream} className="flex flex-col gap-4 text-left">
              {/* Título do sonho */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[var(--text-secondary)]">Título do sonho *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Abrir Estúdio Criativo"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  className="w-full bg-black/10 dark:bg-white/5 border border-[var(--border)] rounded-xl px-3.5 py-2.5 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-sonhos)]"
                  id="dream-title-input"
                />
              </div>

              {/* Categoria */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[var(--text-secondary)]">Categoria</label>
                <div className="grid grid-cols-2 gap-2 text-[10.5px]">
                  {CATEGORIAS.map((cat) => {
                    const isSelected = categoria === cat.val;
                    return (
                      <button
                        type="button"
                        key={cat.val}
                        onClick={() => setCategoria(cat.val)}
                        className={`py-2 rounded-xl border font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                          isSelected
                            ? "bg-amber-500/10 border-amber-500 text-amber-500 dark:text-[#F5A623] scale-[1.02] font-bold"
                            : "bg-black/5 dark:bg-white/5 border-[var(--border)] text-[var(--text-secondary)] hover:bg-black/10 dark:hover:bg-white/10"
                        }`}
                        id={`dream-cat-btn-${cat.val.split(" ")[0]}`}
                      >
                        <span>{cat.val}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Prazo */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[var(--text-secondary)]">Prazo de Conclusão</label>
                <input
                  type="date"
                  required
                  value={prazo}
                  onChange={(e) => setPrazo(e.target.value)}
                  className="w-full bg-black/10 dark:bg-white/5 border border-[var(--border)] rounded-xl px-3.5 py-2.5 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-sonhos)]"
                  id="dream-deadline-input"
                />
              </div>

              {/* Número de marcos/etapas (slider) */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-[var(--text-secondary)]">Marcos / Etapas (1-10)</label>
                  <span className="font-mono text-xs font-bold text-[var(--color-sonhos)] bg-[var(--color-sonhos)]/10 px-2 py-0.5 rounded-full">
                    {marcosCount} {marcosCount === 1 ? "etapa" : "etapas"}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={marcosCount}
                  onChange={(e) => setMarcosCount(Number(e.target.value))}
                  className="w-full accent-[var(--color-sonhos)] bg-black/15 dark:bg-white/10 h-1 rounded-lg outline-none cursor-pointer"
                  id="dream-milestones-slider"
                />
              </div>

              {/* Descrição/intenção */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[var(--text-secondary)]">Descrição ou Intenção Sagrada</label>
                <textarea
                  placeholder="Qual seu principal propósito com este sonho?"
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  rows={3}
                  className="w-full bg-black/10 dark:bg-white/5 border border-[var(--border)] rounded-xl px-3.5 py-2.5 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-sonhos)] resize-none"
                  id="dream-description-input"
                />
              </div>

              <div className="flex gap-3 mt-1">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="flex-1 py-3 text-xs uppercase font-extrabold tracking-wider border border-[var(--border)] rounded-xl hover:bg-black/10 dark:hover:bg-white/5 text-[var(--text-secondary)] transition-all active:scale-95"
                  id="cancel-dream-btn"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 text-xs uppercase font-black tracking-wider bg-[var(--color-sonhos)] text-black rounded-xl hover:brightness-110 shadow-lg active:scale-95 transition-all"
                  id="save-dream-btn"
                >
                  Criar Sonho
                </button>
              </div>
            </form>
          </GlassCard>
        )}

        {/* 4c. MAPA DE CONSTELAÇÃO DINÂMICO */}
        <section className="relative w-full h-[240px] rounded-[24px] bg-card-glass backdrop-blur-xl border border-[var(--border)] overflow-hidden flex items-center justify-center shadow-lg" id="constellation-canvas">
          {/* Constellation SVG layout */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 300 220">
            <defs>
              <radialGradient id="ringGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(245,166,35,0.15)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0)" />
              </radialGradient>
            </defs>
            
            {/* Ambient subtle glow centered on user */}
            <circle cx={centerX} cy={centerY} r="65" fill="url(#ringGlow)" />

            {/* Render dynamic links connecting center node to dreams, and between dreams */}
            {state.dreams.map((dream, idx) => {
              const total = state.dreams.length;
              const angle = (idx / total) * 2 * Math.PI - Math.PI / 2;
              const x = centerX + mapRadius * Math.cos(angle);
              const y = centerY + mapRadius * Math.sin(angle);

              // Connect center to dream star
              return (
                <line 
                  key={`line-cn-${dream.id}`}
                  x1={centerX} 
                  y1={centerY} 
                  x2={x} 
                  y2={y} 
                  stroke="rgba(255, 255, 255, 0.08)" 
                  strokeWidth="1"
                  strokeDasharray="3,3"
                />
              );
            })}

            {/* Connect subsequent stars to create a complete constellation chain */}
            {state.dreams.length > 1 && state.dreams.map((dream, idx) => {
              const total = state.dreams.length;
              const nextIdx = (idx + 1) % total;
              
              const angle1 = (idx / total) * 2 * Math.PI - Math.PI / 2;
              const x1 = centerX + mapRadius * Math.cos(angle1);
              const y1 = centerY + mapRadius * Math.sin(angle1);

              const angle2 = (nextIdx / total) * 2 * Math.PI - Math.PI / 2;
              const x2 = centerX + mapRadius * Math.cos(angle2);
              const y2 = centerY + mapRadius * Math.sin(angle2);

              return (
                <line 
                  key={`line-chain-${dream.id}`}
                  x1={x1} 
                  y1={y1} 
                  x2={x2} 
                  y2={y2} 
                  stroke="rgba(245, 166, 35, 0.12)" 
                  strokeWidth="1.2"
                />
              );
            })}

            {/* Center Node: Representing User */}
            <g className="cursor-pointer" onClick={() => navigate("/voce")}>
              <circle cx={centerX} cy={centerY} r="14" fill="rgba(245, 166, 35, 0.15)" stroke="rgba(245,166,35,0.4)" strokeWidth="1" className="animate-breath" />
              <circle cx={centerX} cy={centerY} r="5" fill="#F5A623" />
            </g>

            {/* Dynamic Star Nodes */}
            {state.dreams.map((dream, idx) => {
              const total = state.dreams.length;
              const angle = (idx / total) * 2 * Math.PI - Math.PI / 2;
              const x = centerX + mapRadius * Math.cos(angle);
              const y = centerY + mapRadius * Math.sin(angle);

              // Map category to aesthetic hex colors
              let color = "#00F5D4"; // default
              if (dream.categoria) {
                const found = CATEGORIAS.find(c => c.val === dream.categoria);
                if (found) color = found.color;
              } else {
                const colorsByChakra = {
                  root: "#C0392B", sacral: "#E67E22", solar: "#F1C40F",
                  heart: "#27AE60", throat: "#2980B9", "third-eye": "#8E44AD", crown: "#D7BDE2"
                };
                color = colorsByChakra[dream.chakra] || color;
              }

              // Radius size based on progress (progress size variation)
              const starRadius = 3.5 + (dream.progresso / 100) * 4.5;

              return (
                <g 
                  key={`star-${dream.id}`} 
                  className="cursor-pointer group"
                  onClick={() => navigate(`/sonhos/${dream.id}`)}
                >
                  {/* Outer breathing aura */}
                  <circle 
                    cx={x} 
                    cy={y} 
                    r={starRadius + 4} 
                    fill="none" 
                    stroke={color} 
                    strokeWidth="0.5" 
                    className="opacity-20 animate-breath" 
                  />
                  {/* Glowing center circle */}
                  <circle 
                    cx={x} 
                    cy={y} 
                    r={starRadius} 
                    fill={color} 
                    className="shadow-[0_0_10px_currentColor] transition-all hover:scale-125 duration-300" 
                  />
                </g>
              );
            })}
          </svg>

          {/* Info Badge */}
          <div className="absolute bottom-3 left-0 w-full text-center flex flex-col items-center">
            <span className="font-mono text-[9px] text-[var(--text-secondary)] font-bold tracking-widest uppercase">
              ✦ Constelação de {state.dreams.length} {state.dreams.length === 1 ? "Meta" : "Metas"} Ativas ✦
            </span>
            <span className="text-[8px] text-[var(--text-muted)] mt-0.5">Clique em uma estrela para abrir os detalhes</span>
          </div>
        </section>

        {/* 4b. LIST OR GRID OF DREAMS */}
        <section className="flex flex-col gap-3.5">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] ml-1 flex items-center gap-1.5 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-sonhos)]" /> Lista de Sonhos & Desejos
          </h3>

          <div className="grid grid-cols-2 gap-4">
            {state.dreams.map((dream) => {
              // Get category meta to color borders and icons beautifully
              let catColor = "#00B89C";
              if (dream.categoria) {
                const found = CATEGORIAS.find(c => c.val === dream.categoria);
                if (found) catColor = found.color;
              } else {
                const colorsByChakra = {
                  root: "#C0392B", sacral: "#E67E22", solar: "#F1C40F",
                  heart: "#27AE60", throat: "#2980B9", "third-eye": "#8E44AD", crown: "#D7BDE2"
                };
                catColor = colorsByChakra[dream.chakra] || catColor;
              }

              return (
                <div 
                  key={dream.id}
                  onClick={() => navigate(`/sonhos/${dream.id}`)}
                  className="relative aspect-[4/5] rounded-[22px] overflow-hidden group cursor-pointer border border-white/5 shadow-md active:scale-[0.98] hover:shadow-lg transition-all"
                  id={`dream-card-item-${dream.id}`}
                >
                  {/* Background image blurring slightly or darkened for clear reading */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ 
                      backgroundImage: `url('${dream.photoUrl}')`,
                      filter: "brightness(0.5) contrast(0.95)"
                    }}
                  />
                  
                  {/* Gradient Glass Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent z-0" />
                  
                  {/* Dynamic Floating Category Badge if present */}
                  {dream.categoria && (
                    <div className="absolute top-3.5 right-3.5 z-20">
                      <span className="text-[8.5px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full backdrop-blur-md bg-black/40 border border-white/10 text-white leading-none">
                        {dream.categoria.split(" ")[0]}
                      </span>
                    </div>
                  )}

                  {/* Content markup */}
                  <div className="relative h-full flex flex-col justify-between p-4.5 z-10 text-left">
                    {/* Top items */}
                    <div className="flex justify-between items-start">
                      <div className="w-8 h-8 rounded-full border border-white/20 bg-white/10 flex items-center justify-center backdrop-blur-md" style={{ borderColor: `${catColor}40` }}>
                        <span className="material-symbols-outlined text-white text-base" style={{ color: catColor }}>{dream.iconName || "spa"}</span>
                      </div>
                    </div>

                    {/* Bottom stats and labels */}
                    <div className="flex flex-col gap-1.5">
                      {/* Circle progress overlay */}
                      <div className="relative w-8 h-8 mb-1 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90 pointer-events-none" viewBox="0 0 36 36">
                          <circle className="text-white/10" cx="18" cy="18" fill="none" r="16" stroke="currentColor" strokeWidth="3" />
                          <circle 
                            cx="18" 
                            cy="18" 
                            fill="none" 
                            r="16" 
                            stroke={catColor} 
                            strokeWidth="3.5" 
                            strokeDasharray={`${dream.progresso}, 100`} 
                            strokeLinecap="round" 
                          />
                        </svg>
                        <span className="absolute text-[8.5px] font-mono font-black text-white">{dream.progresso}%</span>
                      </div>

                      <h3 className="font-sans font-extrabold text-[13.5px] text-white leading-tight line-clamp-1">{dream.titulo}</h3>
                      <p className="font-sans text-[10px] text-zinc-300 leading-none">{dream.restantes} dias restantes</p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Quick Create Node inside the Grid list */}
            <div 
              onClick={() => setIsAdding(!isAdding)}
              className="relative aspect-[4/5] rounded-[22px] bg-black/10 dark:bg-white/5 border border-dashed border-[var(--border)] flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-black/15 dark:hover:bg-white/10 transition-all active:scale-[0.98]"
              id="grid-add-dream-btn"
            >
              <div className="w-11 h-11 rounded-full bg-black/5 dark:bg-white/5 border border-[var(--border)] text-[var(--text-secondary)] flex items-center justify-center shadow-md">
                <span className="material-symbols-outlined text-[24px]">add</span>
              </div>
              <p className="font-sans text-[11px] text-[var(--text-secondary)] font-bold uppercase tracking-wider">Novo Sonho</p>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
