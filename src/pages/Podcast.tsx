import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";

interface Episode {
  id: string;
  titulo: string;
  autor: string;
  duracao: number; // em minutos
  categoria: string;
  photoUrl: string;
  destaque?: boolean;
}

const EPISODES: Episode[] = [
  { id: "1", titulo: 'O Silêncio como Portal', autor: 'Dr. Alan Watts', duracao: 45, categoria: 'Meditação', destaque: true, photoUrl: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=400" },
  { id: "2", titulo: 'Neuroplasticidade & Hábitos', autor: 'Dr. Andrew Huberman', duracao: 62, categoria: 'Foco', photoUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=400" },
  { id: "3", titulo: 'Sono Profundo & Sonhos Lúcidos', autor: 'Matthew Walker', duracao: 38, categoria: 'Sono', photoUrl: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80&w=400" },
  { id: "4", titulo: 'Presença Plena', autor: 'Mooji', duracao: 52, categoria: 'Meditação', photoUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400" },
  { id: "5", titulo: 'Frequências que Curam', autor: 'Cicluz Lumi', duracao: 30, categoria: 'Espiritualidade', photoUrl: "https://images.unsplash.com/photo-1518241353330-0f7941c2d1b7?q=80&w=400" },
  { id: "6", titulo: 'Produtividade Consciente', autor: 'Cal Newport', duracao: 55, categoria: 'Foco', photoUrl: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=400" },
];

export default function Podcast() {
  const navigate = useNavigate();
  const [state] = useAppStore();
  const [currentCategory, setCategory] = useState("Todos");
  const [playingEpisode, setPlayingEpisode] = useState<Episode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  // Simulation timer for progress
  useEffect(() => {
    let timer: any;
    if (isPlaying && playingEpisode) {
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          const totalSecs = playingEpisode.duracao * 60;
          if (prev >= totalSecs) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, playingEpisode]);

  const handlePlayToggle = (ep: Episode) => {
    if (playingEpisode?.id === ep.id) {
      setIsPlaying(!isPlaying);
    } else {
      setPlayingEpisode(ep);
      setCurrentTime(0);
      setIsPlaying(true);
    }
  };

  const handleSkipBackward = () => {
    setCurrentTime((prev) => Math.max(0, prev - 15));
  };

  const handleSkipForward = () => {
    if (!playingEpisode) return;
    setCurrentTime((prev) => Math.min(playingEpisode.duracao * 60, prev + 15));
  };

  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = Math.floor(secs % 60);
    if (h > 0) {
      return `${h}:${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
    }
    return `${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const filteredEpisodes = currentCategory === "Todos"
    ? EPISODES
    : EPISODES.filter((ep) => ep.categoria === currentCategory);

  const featuredEpisode = EPISODES.find(e => e.destaque) || EPISODES[0];

  return (
    <div className="flex-1 flex flex-col pb-48 pt-6 px-6 bg-[var(--void)] relative min-h-screen text-[var(--text-primary)] transition-colors duration-500">
      {/* Background layer */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:24px_24px] z-0" />

      {/* TopAppBar */}
      <nav className="flex justify-between items-center z-10 w-full mb-6">
        <button 
          onClick={() => navigate("/voce")}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--color-lumi)]/35 active:scale-95 transition-all"
          id="podcast-back-btn"
        >
          <span className="material-symbols-outlined font-semibold">arrow_back</span>
        </button>
        <div className="flex flex-col items-center">
          <p className="text-[var(--color-lumi)] font-mono text-[9px] tracking-widest uppercase leading-none mb-1">
            Conversas que Transformam
          </p>
          <h1 className="font-sans font-black text-xl tracking-tighter leading-none italic text-[var(--text-primary)]" style={{ fontFamily: "'Helvetica Neue', system-ui, sans-serif" }}>
            LUMI CAST
          </h1>
        </div>
        <div className="w-10 h-10 flex items-center justify-center bg-black/5 dark:bg-white/5 border border-[var(--border)] rounded-full text-[var(--text-muted)] animate-breath">
          <span className="material-symbols-outlined font-bold text-[18px]">podcasts</span>
        </div>
      </nav>

      {/* Main Container */}
      <main className="flex-1 flex flex-col gap-6 z-10">

        {/* Featured Episode Card */}
        <section className="flex flex-col gap-2.5">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] ml-1 flex items-center gap-1.5 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-lumi)]" /> Destaque da Semana
          </h3>
          <div 
            onClick={() => handlePlayToggle(featuredEpisode)}
            className="relative w-full aspect-[5/4] rounded-[24px] overflow-hidden group cursor-pointer border border-[var(--border)] shadow-xl transition-all duration-300"
            id="featured-episode-card"
          >
            {/* Cover image bg with overlay */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ 
                backgroundImage: `url('${featuredEpisode.photoUrl}')`,
                filter: "brightness(0.5) contrast(1.05)"
              }}
            />
            {/* Gradiated Glass Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-0" />
            
            {/* Details overlay */}
            <div className="absolute inset-0 p-5 flex flex-col justify-between text-left z-10">
              <div className="flex justify-between items-start">
                <span className="inline-flex items-center gap-1 bg-[var(--color-lumi)]/20 text-[var(--color-lumi)] px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider backdrop-blur-md border border-[var(--color-lumi)]/30">
                  <span className="material-symbols-outlined text-[10px] font-bold">star</span>
                  Episódio em Destaque
                </span>
                <span className="font-mono text-[10px] text-white/50 backdrop-blur-md bg-black/40 border border-white/5 px-2 py-0.5 rounded-full">
                  {featuredEpisode.categoria}
                </span>
              </div>

              <div className="flex items-end justify-between w-full gap-4">
                <div className="flex flex-col gap-1 min-w-0 flex-1">
                  <h3 className="font-sans font-black text-white text-base leading-tight tracking-tight">{featuredEpisode.titulo}</h3>
                  <p className="text-zinc-300 font-medium text-[10px] leading-none mt-1">
                    {featuredEpisode.autor} • {featuredEpisode.duracao} min
                  </p>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <button 
                    type="button" 
                    className="w-11 h-11 rounded-full bg-[var(--color-lumi)] hover:bg-[var(--color-lumi)]/90 text-black flex items-center justify-center shadow-lg active:scale-90 transition-all shrink-0 cursor-pointer"
                    id="featured-play-btn"
                  >
                    <span className="material-symbols-outlined font-black">
                      {isPlaying && playingEpisode?.id === featuredEpisode.id ? "pause" : "play_arrow"}
                    </span>
                  </button>

                  {/* Audio Bars visuals */}
                  <div className="flex items-end gap-[1.5px] h-3">
                    {[...Array(6)].map((_, i) => (
                      <div 
                        key={i} 
                        className={`w-[2.5px] bg-[var(--color-lumi)]/85 rounded-full transition-all duration-300 ${
                          isPlaying && playingEpisode?.id === featuredEpisode.id ? "animate-[pulse_1s_infinite_alternate]" : "h-1"
                        }`}
                        style={{ 
                          animationDelay: `${i * 0.15}s`,
                          height: isPlaying && playingEpisode?.id === featuredEpisode.id ? "12px" : "4px"
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter categories tabs - horizontally scrollable */}
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar -mx-6 px-6 py-0.5">
          {["Todos", "Meditação", "Foco", "Entrevistas", "Sono", "Espiritualidade"].map((cat) => {
            const isSel = currentCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all border cursor-pointer ${
                  isSel 
                    ? "bg-[var(--color-lumi)]/10 text-[var(--color-lumi)] border-[var(--color-lumi)]/35 font-bold shadow-[inset_0_0_8px_rgba(0,245,212,0.15)]" 
                    : "bg-black/5 dark:bg-white/5 border-[var(--border)] text-[var(--text-secondary)] hover:bg-black/10 dark:hover:bg-white/10"
                }`}
                id={`filter-podcast-${cat}`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Episodes list */}
        <section className="flex flex-col gap-3.5">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] ml-1 text-left flex items-center gap-1.5 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)]" /> Todos os Episódios
          </h3>
          <div className="flex flex-col gap-2.5">
            {filteredEpisodes.length === 0 ? (
              <div className="py-8 text-center text-xs text-[var(--text-muted)] italic">
                Nenhum episódio encontrado nesta categoria.
              </div>
            ) : (
              filteredEpisodes.map((ep) => {
                const isCurrent = playingEpisode?.id === ep.id;
                const isPlayingThis = isPlaying && isCurrent;
                return (
                  <div 
                    key={ep.id}
                    onClick={() => handlePlayToggle(ep)}
                    className={`glass-panel p-3.5 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-black/10 dark:hover:bg-white/5 transition-all text-left group ${
                      isCurrent ? "border-[var(--color-lumi)]/25 bg-[var(--color-lumi)]/[0.02]" : "border-[var(--border)]"
                    }`}
                    id={`episode-row-${ep.id}`}
                  >
                    {/* Play index btn or animated bars */}
                    <button 
                      type="button"
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                        isCurrent 
                          ? "bg-[var(--color-lumi)]/10 border-[var(--color-lumi)]/30 text-[var(--color-lumi)] shadow-sm" 
                          : "bg-black/5 dark:bg-white/5 border-[var(--border)] text-[var(--text-secondary)] group-hover:border-[var(--color-lumi)]/30 group-hover:text-[var(--color-lumi)]"
                      }`}
                    >
                      <span className="material-symbols-outlined text-base font-bold shrink-0">
                        {isPlayingThis ? "pause" : "play_arrow"}
                      </span>
                    </button>

                    {/* Metadata column */}
                    <div className="flex-1 min-w-0 text-left">
                      <h4 className={`font-sans font-bold text-xs truncate leading-snug ${isPlayingThis ? "text-[var(--color-lumi)]" : "text-[var(--text-primary)]"}`}>
                        {ep.titulo}
                      </h4>
                      <p className="text-[10px] text-[var(--text-secondary)] leading-none mt-1">
                        {ep.autor} · {ep.duracao} min
                      </p>
                    </div>

                    {/* Horizontal category tag */}
                    <span className="text-[9px] font-semibold text-[var(--text-muted)] border border-[var(--border)] bg-black/5 dark:bg-white/5 px-2.5 py-0.5 rounded-full shrink-0">
                      {ep.categoria}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </section>

      </main>

      {/* Mini Player */}
      {playingEpisode && (
        <div 
          className="fixed bottom-24 left-4 right-4 z-40 glass-heavy rounded-2xl border border-[var(--border)] p-3 flex flex-col gap-2.5 shadow-[0_8px_30px_rgb(0,0,0,0.3)] animate-breath duration-700 max-w-[358px] mx-auto"
          id="mini-audio-player"
        >
          {/* Top Row: Thumbnail, Info & Controls */}
          <div className="flex items-center justify-between select-none">
            {/* Episode details on left */}
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className={`w-9 h-9 rounded-xl overflow-hidden border border-[var(--border)] shrink-0 ${isPlaying ? "animate-[pulse_2s_infinite]" : ""}`}>
                <img alt="Episode Cover" className="w-full h-full object-cover" src={playingEpisode.photoUrl} />
              </div>
              <div className="min-w-0 text-left">
                <span className="text-[11.5px] font-bold text-[var(--text-primary)] leading-tight block truncate">
                  {playingEpisode.titulo}
                </span>
                <span className="text-[10px] text-[var(--text-secondary)] leading-none block mt-0.5 truncate">
                  {playingEpisode.autor}
                </span>
              </div>
            </div>

            {/* Simulated audio controls on right */}
            <div className="flex items-center gap-1.5 shrink-0 ml-2">
              <button 
                type="button"
                onClick={handleSkipBackward}
                className="w-8 h-8 rounded-full flex items-center justify-center border border-[var(--border)] bg-black/5 dark:bg-white/5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] active:scale-95 transition-all cursor-pointer"
                title="Voltar 15s"
                id="player-skip-back-btn"
              >
                <span className="material-symbols-outlined text-sm font-bold shrink-0">replay_15</span>
              </button>
              
              <button 
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 rounded-full bg-[var(--color-lumi)] text-black flex items-center justify-center hover:brightness-110 active:scale-90 transition-all shadow-md cursor-pointer shrink-0"
                title={isPlaying ? "Pausar" : "Tocar"}
                id="player-play-pause-btn"
              >
                <span className="material-symbols-outlined text-lg font-black shrink-0">
                  {isPlaying ? "pause" : "play_arrow"}
                </span>
              </button>

              <button 
                type="button"
                onClick={handleSkipForward}
                className="w-8 h-8 rounded-full flex items-center justify-center border border-[var(--border)] bg-black/5 dark:bg-white/5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] active:scale-95 transition-all cursor-pointer"
                title="Avançar 15s"
                id="player-skip-forward-btn"
              >
                <span className="material-symbols-outlined text-sm font-bold shrink-0">forward_15</span>
              </button>
            </div>
          </div>

          {/* Bottom Row: Slider & Time Displays */}
          <div className="flex flex-col gap-1 w-full px-0.5">
            <input 
              type="range"
              min="0"
              max={playingEpisode.duracao * 60}
              value={currentTime}
              onChange={(e) => setCurrentTime(Number(e.target.value))}
              className="w-full accent-[var(--color-lumi)] h-1 bg-black/10 dark:bg-white/10 rounded-lg outline-none cursor-pointer"
              id="player-interactive-slider"
            />
            <div className="flex justify-between items-center text-[9px] font-mono font-black text-[var(--text-muted)] leading-none">
              <span>{formatTime(currentTime)}</span>
              <span>{playingEpisode.duracao}:00</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
