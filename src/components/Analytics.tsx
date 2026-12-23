import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { initAnalytics, trackPageView } from "@/lib/analytics";
import { Analytics as VercelAnalytics } from "@vercel/analytics/react";

// Recusar e Aceitar usam o mesmo estilo de propósito: nenhuma das escolhas é favorecida.
const compactButton = "min-h-11 rounded-[0.38rem] border border-white/25 px-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-cyan-200/60 hover:bg-white/5";

const Analytics = () => {
  const location = useLocation();
  const portfolioRoute = location.pathname === "/portfolio" || location.pathname.startsWith("/projetos/");
  const [consent, setConsent] = useState<"accepted" | "rejected" | "undecided" | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("denilson-cookie-consent");
      setConsent(saved === "accepted" || saved === "rejected" ? saved : "undecided");
    } catch {
      setConsent("undecided");
    }
  }, []);

  const trackedPath = useRef<string | null>(null);

  useEffect(() => {
    if (consent !== "accepted") return;
    const path = `${location.pathname}${location.search}`;
    if (trackedPath.current === path) return;

    // A tag do Google já registra a primeira página ao carregar; aqui entram só as trocas de página.
    if (trackedPath.current === null) {
      trackedPath.current = path;
      initAnalytics();
      return;
    }

    // Espera a página nova definir o próprio título antes de registrar a visita.
    const timer = window.setTimeout(() => {
      trackedPath.current = path;
      trackPageView(path);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [consent, location.pathname, location.search]);

  const chooseConsent = (choice: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem("denilson-cookie-consent", choice);
    } catch {
      // The choice still applies to this page when browser storage is unavailable.
    }
    setConsent(choice);
  };

  return (
    <>
      {consent === "accepted" ? <VercelAnalytics /> : null}
      {consent === "undecided" ? (
        <aside
          className={portfolioRoute ? "portfolio-consent" : "home-consent fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[90] rounded-[0.6rem] border border-white/15 bg-[#0c1522] px-3 py-2 shadow-2xl sm:left-auto sm:max-w-md"}
          aria-label="Preferências de cookies"
        >
          <div className={portfolioRoute ? "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between" : "flex items-center justify-between gap-3"}>
            <p className={portfolioRoute ? "text-sm leading-relaxed text-slate-300" : "text-[13px] leading-snug text-slate-300"}>
              {portfolioRoute ? "Podemos medir as visitas com cookies opcionais?" : "Aceita cookies opcionais para medir visitas?"} <Link to="/cookies" className="whitespace-nowrap text-cyan-200 underline underline-offset-2">Saiba mais</Link>.
            </p>
            <div className="flex shrink-0 gap-2">
              <button onClick={() => chooseConsent("rejected")} className={portfolioRoute ? "rounded-sm border border-white/15 px-4 py-2 text-sm text-slate-200 hover:border-white/30" : compactButton}>Recusar</button>
              <button onClick={() => chooseConsent("accepted")} className={portfolioRoute ? "rounded-sm bg-cyan-200 px-4 py-2 text-sm font-semibold text-[#061019] hover:bg-white" : compactButton}>Aceitar</button>
            </div>
          </div>
        </aside>
      ) : null}
    </>
  );
};

export default Analytics;
