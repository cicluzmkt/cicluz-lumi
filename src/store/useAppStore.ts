import { useState, useEffect } from "react";

export const getTodayString = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export interface Evento {
  id: string;
  titulo: string;
  inicio: string;
  fim: string;
  tipo: "Trabalho" | "Saúde" | "Lumi" | "Pessoal" | "outro"; // Trabalho=vermelho, Saúde=azul, Lumi=teal, Pessoal=âmbar, outro
  data: string; // YYYY-MM-DD
}

export interface Dream {
  id: string;
  titulo: string;
  progresso: number;
  restantes: number;
  chakra: "root" | "sacral" | "solar" | "heart" | "throat" | "third-eye" | "crown";
  conquistarData: string;
  checklist: { id: string; texto: string; concluido: boolean }[];
  photoUrl: string;
  iconName: string;
  categoria?: "Espiritual ✨" | "Carreira 💼" | "Saúde 💚" | "Relacionamentos 💛" | "Financeiro 💰" | "Criatividade 🎨";
  descricao?: string;
}

export interface AppState {
  userName: string;
  xp: number;
  streak: number;
  onboardingCompleted: boolean;
  objetivo: string;
  momento: string;
  frequencia: string;
  eventos: Evento[];
  dreams: Dream[];
  mood: string;
  age: number;
  areaAtuaca: string;
  xpToastMessage: string | null;
  theme: "dark" | "light";
  cristaisConquistados: string[];
  chatHistory: { id: string; sender: "user" | "lumi"; texto: string; timestamp: string }[];
}

const DEFAULT_STATE: AppState = {
  userName: "Gabriel Araujo",
  xp: 145,
  streak: 7,
  onboardingCompleted: false,
  objetivo: "Proteger o Focus",
  momento: "Trabalho / Estudo",
  frequencia: "Diariamente",
  mood: "🙂",
  age: 28,
  areaAtuaca: "Tecnologia",
  xpToastMessage: null,
  theme: "dark",
  cristaisConquistados: ["orgulho", "engajada", "decidida"],
  chatHistory: [
    {
      id: "1",
      sender: "lumi",
      texto: "Olá. Estou aqui para ouvir. Se quiser, podemos fazer um exercício de respiração para começar ou refletir sobre o seu dia.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }
  ],
  eventos: [
    { id: "1", titulo: "Reunião Criativa", inicio: "10:00", fim: "11:30", tipo: "Lumi", data: getTodayString() },
    { id: "2", titulo: "Almoço Zen", inicio: "12:30", fim: "13:30", tipo: "Saúde", data: getTodayString() },
  ],
  dreams: [
    {
      id: "jardim-interno",
      titulo: "Jardim Interno",
      progresso: 65,
      restantes: 12,
      chakra: "heart",
      conquistarData: "Agosto 2026",
      photoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDjOEzzEv4sEo_j_0rRYZBg55hM-j0ZrONxEeDuXlp5eIaxQh0gp2H_33Le0rdURu-MUiYTpCAfE9GIiOPeTrYtL60ZZBCbFY2tDgUR0GAFusKGDTcG9lDNfgdceYEma7Cqjtk9mPRkWsoddg3UiYoYs6y2g77yVP4LnFPI-R6iugypEVhKvsrI0Jx_KM0FuwhYF4gAkf1pTrh1c0YvAKOhPRF8HLZcseIvRtkdy1yqmyL7ogUTUBsI57CefoRDSxoGrJVvIdPHRMw",
      iconName: "eco",
      checklist: [
        { id: "1", texto: "Criar rotina matinal", concluido: true },
        { id: "2", texto: "Meditar 5x por semana", concluido: true },
        { id: "3", texto: "Completar curso de meditação", concluido: false },
      ],
    },
    {
      id: "pico-foco",
      titulo: "Pico de Foco",
      progresso: 30,
      restantes: 45,
      chakra: "solar",
      conquistarData: "Outubro 2026",
      photoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA55G3-2kw-nlEgoYKIupowJlNmG0J97GUsKlkUXbDlq5GrZllSZitMjpisxlj0HqqTSoJ5ndYiTPgLNK2lIh834JFOfx-7-gbfycSY2achldOmt9qrw9iskZAsLskEfOyoTL5Pt6iGSAK5rNxT_m7m5OSsfUGOKTf9mEceIA1YjPA8zQBu9Yw8--WEpmj1fzvACDSIFA2cP16-yB6d8puXu0wC3KGWUeSEyxev16sBaaSQCnqVetV9aGRoRZJiBkQVYnAZMXhQ3Ms",
      iconName: "terrain",
      checklist: [
        { id: "1", texto: "Completar sessões de 45 min", concluido: false },
        { id: "2", texto: "Evitar redes sociais", concluido: true },
      ],
    },
    {
      id: "clareza-mental",
      titulo: "Clareza Mental",
      progresso: 85,
      restantes: 3,
      chakra: "third-eye",
      conquistarData: "Julho 2026",
      photoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCqVwYDGN3a3MejqaGZgAmFqWOXCoO70nG3rAWf_yW-z1vBUNTzSobx3IUnj6hYvGV6Q2bHE5WTgk__xLZAYBwgOjI-saOYzb3iAHQ7QTIvYCNakCHd4bF81-wMomGM9pmdD5xteNF__P024rGZQp6IXdU0q3IPyTrGPMQv2iJlEqgilk3MWiX0ENS3IxTVGA23RMzYc13GCut4ZMB6RfJGRSAxociEvMG4wdXoCSDJmjRKLgKeJkRM3y3fVbiVXyRfKqQR-pPd8d8",
      iconName: "psychology",
      checklist: [
        { id: "1", texto: "Dormir antes das 23h", concluido: true },
        { id: "2", texto: "Anotar sonhos diariamente", concluido: true },
        { id: "3", texto: "Praticar 15 min de silêncio", concluido: false },
      ],
    },
  ],
};

const STORAGE_KEYS = {
  USER: 'cicluz_user',
  XP: 'cicluz_xp', 
  STREAK: 'cicluz_streak',
  AGENDA: 'cicluz_agenda',
  SONHOS: 'cicluz_sonhos',
  CHAT: 'cicluz_chat',
  THEME: 'cicluz_theme',
  CRISTAIS: 'cicluz_cristais',
  ONBOARDING_DONE: 'cicluz_onboarding_done'
};

// Listeners collection
const listeners = new Set<() => void>();

let state: AppState = (() => {
  try {
    const rawUser = localStorage.getItem(STORAGE_KEYS.USER);
    const rawXp = localStorage.getItem(STORAGE_KEYS.XP);
    const rawStreak = localStorage.getItem(STORAGE_KEYS.STREAK);
    const rawOnboardingDone = localStorage.getItem(STORAGE_KEYS.ONBOARDING_DONE);
    const rawTheme = localStorage.getItem(STORAGE_KEYS.THEME);
    const rawAgenda = localStorage.getItem(STORAGE_KEYS.AGENDA);
    const rawSonhos = localStorage.getItem(STORAGE_KEYS.SONHOS);
    const rawCristais = localStorage.getItem(STORAGE_KEYS.CRISTAIS);
    const rawChat = localStorage.getItem(STORAGE_KEYS.CHAT);

    const rawCombined = localStorage.getItem("cicluz_lumi_state");
    const combined = rawCombined ? JSON.parse(rawCombined) : null;

    const loadedState: Partial<AppState> = {};

    if (rawUser) {
      try {
        const parsedUser = JSON.parse(rawUser);
        if (parsedUser && typeof parsedUser === 'object') {
          loadedState.userName = parsedUser.name || DEFAULT_STATE.userName;
          loadedState.age = parsedUser.age || DEFAULT_STATE.age;
          loadedState.areaAtuaca = parsedUser.areaAtuaca || DEFAULT_STATE.areaAtuaca;
          loadedState.objetivo = parsedUser.objetivo || DEFAULT_STATE.objetivo;
          loadedState.momento = parsedUser.momento || DEFAULT_STATE.momento;
          loadedState.frequencia = parsedUser.frequencia || DEFAULT_STATE.frequencia;
        } else {
          loadedState.userName = rawUser;
        }
      } catch {
        loadedState.userName = rawUser;
      }
    }

    if (rawXp) {
      loadedState.xp = Number(rawXp);
    }
    if (rawStreak) {
      loadedState.streak = Number(rawStreak);
    }
    if (rawOnboardingDone) {
      loadedState.onboardingCompleted = rawOnboardingDone === "true";
    }
    if (rawTheme) {
      loadedState.theme = rawTheme as "dark" | "light";
    }
    if (rawAgenda) {
      try { loadedState.eventos = JSON.parse(rawAgenda); } catch {}
    }
    if (rawSonhos) {
      try { loadedState.dreams = JSON.parse(rawSonhos); } catch {}
    }
    if (rawCristais) {
      try { loadedState.cristaisConquistados = JSON.parse(rawCristais); } catch {}
    }
    if (rawChat) {
      try { loadedState.chatHistory = JSON.parse(rawChat); } catch {}
    }

    return {
      ...DEFAULT_STATE,
      ...combined,
      ...loadedState,
      xpToastMessage: null
    };
  } catch (e) {
    console.error("Failed to load local state", e);
  }
  return DEFAULT_STATE;
})();

const saveState = () => {
  try {
    localStorage.setItem("cicluz_lumi_state", JSON.stringify(state));
    
    // Save to individual keys to fulfill precise requirements
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify({
      name: state.userName,
      age: state.age,
      areaAtuaca: state.areaAtuaca,
      objetivo: state.objetivo,
      momento: state.momento,
      frequencia: state.frequencia
    }));
    localStorage.setItem(STORAGE_KEYS.XP, String(state.xp));
    localStorage.setItem(STORAGE_KEYS.STREAK, String(state.streak));
    localStorage.setItem(STORAGE_KEYS.ONBOARDING_DONE, String(state.onboardingCompleted));
    localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
    localStorage.setItem(STORAGE_KEYS.AGENDA, JSON.stringify(state.eventos));
    localStorage.setItem(STORAGE_KEYS.SONHOS, JSON.stringify(state.dreams));
    localStorage.setItem(STORAGE_KEYS.CRISTAIS, JSON.stringify(state.cristaisConquistados));
    localStorage.setItem(STORAGE_KEYS.CHAT, JSON.stringify(state.chatHistory));
  } catch (e) {
    console.error("Failed to save state", e);
  }
  listeners.forEach((listener) => listener());
};

export const store = {
  getState: () => state,
  
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  updateState: (updates: Partial<AppState>) => {
    state = { ...state, ...updates };
    saveState();
  },

  addXP: (amount: number) => {
    const newXp = state.xp + amount;
    state = {
      ...state,
      xp: newXp,
      xpToastMessage: `+${amount} XP — Sessão concluída`,
    };
    saveState();
    
    // Auto clear toast after 2.5s
    setTimeout(() => {
      state = { ...state, xpToastMessage: null };
      saveState();
    }, 2500);
  },

  setMood: (mood: string) => {
    state = { ...state, mood };
    saveState();
  },

  addDream: (dream: Omit<Dream, "id">) => {
    const id = dream.titulo.toLowerCase().replace(/\s+/g, "-") + "-" + Date.now().toString().slice(-4);
    const newDream: Dream = { ...dream, id };
    state = { ...state, dreams: [...state.dreams, newDream] };
    saveState();
  },

  removeDream: (id: string) => {
    state = { ...state, dreams: state.dreams.filter((d) => d.id !== id) };
    saveState();
  },

  updateDream: (dreamId: string, updates: Partial<Dream>) => {
    state = {
      ...state,
      dreams: state.dreams.map((d) => (d.id === dreamId ? { ...d, ...updates } : d)),
    };
    saveState();
  },

  toggleChecklistItem: (dreamId: string, itemId: string) => {
    state = {
      ...state,
      dreams: state.dreams.map((d) => {
        if (d.id !== dreamId) return d;
        const newChecklist = d.checklist.map((item) =>
          item.id === itemId ? { ...item, concluido: !item.concluido } : item
        );
        // Calculate new progress dynamically
        const completed = newChecklist.filter((item) => item.concluido).length;
        const total = newChecklist.length;
        const progresso = total > 0 ? Math.round((completed / total) * 100) : 0;
        return { ...d, checklist: newChecklist, progresso };
      }),
    };
    saveState();
  },

  addChecklistItem: (dreamId: string, text: string) => {
    state = {
      ...state,
      dreams: state.dreams.map((d) => {
        if (d.id !== dreamId) return d;
        const newItem = {
          id: Date.now().toString(),
          texto: text,
          concluido: false,
        };
        const newChecklist = [...d.checklist, newItem];
        const completed = newChecklist.filter((item) => item.concluido).length;
        const total = newChecklist.length;
        const progresso = total > 0 ? Math.round((completed / total) * 100) : 0;
        return { ...d, checklist: newChecklist, progresso };
      }),
    };
    saveState();
  },

  addEvento: (evento: Omit<Evento, "id">) => {
    const newEvent: Evento = { ...evento, id: Date.now().toString() };
    state = { ...state, eventos: [...state.eventos, newEvent] };
    saveState();
  },

  removeEvento: (id: string) => {
    state = { ...state, eventos: state.eventos.filter((e) => e.id !== id) };
    saveState();
  },

  addChatMessage: (sender: "user" | "lumi", texto: string) => {
    const newMsg = {
      id: Date.now().toString(),
      sender,
      texto,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    // Slice only the last 20 messages to keep the state clean and satisfy constraints
    const newChatHistory = [...state.chatHistory, newMsg].slice(-20);
    state = { ...state, chatHistory: newChatHistory };
    saveState();
  },

  clearChatHistory: () => {
    state = {
      ...state,
      chatHistory: [
        {
          id: Date.now().toString(),
          sender: "lumi",
          texto: `Olá, ${state.userName.split(" ")[0]}. Como posso te ajudar hoje?`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        }
      ]
    };
    saveState();
  },

  setTheme: (theme: "dark" | "light") => {
    state = { ...state, theme };
    saveState();
  },

  toggleTheme: () => {
    const nextTheme = state.theme === "dark" ? "light" : "dark";
    state = { ...state, theme: nextTheme };
    saveState();
  },

  toggleCristal: (id: string) => {
    const exist = state.cristaisConquistados.includes(id);
    const updated = exist 
      ? state.cristaisConquistados.filter(c => c !== id)
      : [...state.cristaisConquistados, id];
    state = { ...state, cristaisConquistados: updated };
    saveState();
  },

  resetStore: () => {
    state = { 
      ...DEFAULT_STATE,
      chatHistory: [
        {
          id: Date.now().toString(),
          sender: "lumi",
          texto: "Olá. Estou aqui para ouvir. Se quiser, podemos fazer um exercício de respiração para começar ou refletir sobre o seu dia.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        }
      ]
    };
    saveState();
  },
};

export const useAppStore = (): [AppState, typeof store] => {
  const [localState, setLocalState] = useState<AppState>(state);
  
  useEffect(() => {
    const handleUpdate = () => {
      setLocalState(state);
    };
    return store.subscribe(handleUpdate);
  }, []);

  return [localState, store];
};
