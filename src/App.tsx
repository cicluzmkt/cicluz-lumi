import React from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useAppStore } from "./store/useAppStore";

// Pages
import Onboarding from "./pages/Onboarding";
import Vida from "./pages/Vida";
import Foco from "./pages/Foco";
import FocoSessao from "./pages/FocoSessao";
import FocoCompleta from "./pages/FocoCompleta";
import LumiChat from "./pages/LumiChat";
import Sonhos from "./pages/Sonhos";
import SonhoDetalhe from "./pages/SonhoDetalhe";
import Voce from "./pages/Voce";
import Podcast from "./pages/Podcast";
import Frequencias from "./pages/Frequencias";
import Calendario from "./pages/Calendario";
import Configuracoes from "./pages/Configuracoes";

// Components
import BottomNav from "./components/BottomNav";
import XpToast from "./components/XpToast";

// Layout wrapper that conditionally renders BottomNav based on current route
function AppLayout() {
  const [state] = useAppStore();
  const location = useLocation();
  const currentPath = location.pathname;

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", state.theme);
  }, [state.theme]);

  // Paths where BottomNav should be rendered
  const showBottomNav = 
    currentPath !== "/onboarding" && 
    currentPath !== "/" && 
    currentPath !== "/foco/sessao";

  // If onboarding is not completed, enforce Onboarding route
  if (!state.onboardingCompleted && currentPath !== "/onboarding") {
    return <Navigate to="/onboarding" replace />;
  }

  // If onboarding is completed and trying to access / or /onboarding, send to home
  if (state.onboardingCompleted && (currentPath === "/" || currentPath === "/onboarding")) {
    return <Navigate to="/vida" replace />;
  }

  const isLight = state.theme === "light";

  return (
    <div className={`relative w-full max-w-[390px] min-h-screen mx-auto overflow-x-hidden flex flex-col shadow-[0_0_80px_rgba(0,0,0,0.85)] border-x transition-colors duration-500 font-sans ${
      isLight 
        ? "bg-[#F4F6F5] border-black/5 text-[#1C2523]" 
        : "bg-[#0B1210] border-white/5 text-[#dde4e0]"
    }`}>
      {/* Delicate background glowing color spots (Artistic Flair Theme) */}
      <div className={`absolute top-[-5%] left-[-10%] w-[220px] h-[220px] bg-[#00F5D4] rounded-full opacity-10 blur-[60px] pointer-events-none z-0`} />
      <div className={`absolute bottom-[-5%] right-[-10%] w-[220px] h-[220px] bg-[#E85C3A] rounded-full opacity-10 blur-[60px] pointer-events-none z-0`} />
      <div className={`absolute top-[40%] right-[-10%] w-[150px] h-[150px] bg-[#3B82F6] rounded-full opacity-5 blur-[50px] pointer-events-none z-0`} />

      <div className="flex-1 flex flex-col z-10 relative">
        <Routes>
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/vida" element={<Vida />} />
          <Route path="/vida/calendario" element={<Calendario />} />
          <Route path="/foco" element={<Foco />} />
          <Route path="/foco/sessao" element={<FocoSessao />} />
          <Route path="/foco/completa" element={<FocoCompleta />} />
          <Route path="/foco/frequencias" element={<Frequencias />} />
          <Route path="/lumi" element={<LumiChat />} />
          <Route path="/sonhos" element={<Sonhos />} />
          <Route path="/sonhos/:id" element={<SonhoDetalhe />} />
          <Route path="/voce" element={<Voce />} />
          <Route path="/voce/podcast" element={<Podcast />} />
          <Route path="/voce/configuracoes" element={<Configuracoes />} />
          
          {/* Catch-all */}
          <Route 
            path="*" 
            element={<Navigate to={state.onboardingCompleted ? "/vida" : "/onboarding"} replace />} 
          />
        </Routes>
      </div>
      
      {/* Dynamic persistent Bottom Navigation bar */}
      {showBottomNav && <BottomNav />}

      {/* Global XP Toast animation layer */}
      <XpToast />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
