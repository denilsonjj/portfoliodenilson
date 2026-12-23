import * as React from "react";
import "./hero-motion.css";

export const HeroMotion = () => {
  const scene = React.useRef<HTMLDivElement | null>(null);
  const mount = React.useCallback((node: HTMLDivElement | null) => {
    scene.current = node;
    if (node) node.dataset.phase = "wait";
  }, []);

  React.useEffect(() => {
    const root = scene.current!;
    root.dataset.phase = "wait";
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const button = root.querySelector("button")!;
    let observer: IntersectionObserver | undefined;

    function play() {
      if (motion.matches || root.dataset.phase === "play") return;
      observer?.disconnect();
      button.disabled = true;
      root.dataset.phase = "wait";
      // Consolida a posição inicial antes de reiniciar as animações.
      void root.offsetWidth;
      root.dataset.phase = "play";
    }

    function finish() {
      observer?.disconnect();
      root.dataset.phase = "done";
      button.disabled = motion.matches;
    }

    function onEnd(event: AnimationEvent) {
      if (event.animationName === "hm-send") finish();
    }

    function watch() {
      if (root.dataset.phase !== "wait") return;
      if (!("IntersectionObserver" in window)) return play();
      observer = new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio >= 0.4 && root.dataset.phase === "wait") play();
      }, { threshold: 0.4 });
      observer.observe(root);
    }

    // Só começa depois da carga, para não disputar processamento com a página no celular.
    let timer: number | undefined;
    function schedule() {
      timer = window.setTimeout(watch, 600);
    }

    button.addEventListener("click", play);
    root.addEventListener("animationend", onEnd);
    motion.addEventListener("change", finish);

    if (motion.matches) finish();
    else if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", schedule);
      observer?.disconnect();
      button.removeEventListener("click", play);
      root.removeEventListener("animationend", onEnd);
      motion.removeEventListener("change", finish);
      delete root.dataset.phase;
      button.disabled = true;
    };
  }, []);

  return (
    <div className="hero-motion" ref={mount}>
      <span className="hm-sr">Planilhas, recados e arquivos soltos se organizam em um painel de vendas, estoque, contas e tarefas.</span>
      <div className="hm-scene" aria-hidden="true">
        <div className="hm-head"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5"/></svg>Visão geral<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v16H4z M8 3v4m8-4v4M4 10h16"/></svg>Últimos 7 dias</span></div>
        <div className="hm-card hm-kpi hm-k0">
          <span className="hm-old"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2h9l5 5v15H5z M14 2v6h5M8 12h8m-8 4h8m-5-4v7"/></svg>vendas_final_v3.xlsx</span>
          <div className="hm-new"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-9m-7 0h7v7"/></svg>Vendas</span><strong>R$ 8.420</strong></div>
        </div>
        <div className="hm-card hm-kpi hm-k1">
          <span className="hm-old"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5m-9 5v10M8 4.5l9 5"/></svg>Estoque</span>
          <div className="hm-new"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5m-9 5v10M8 4.5l9 5"/></svg>Estoque</span><strong>126<small> itens</small></strong></div>
        </div>
        <div className="hm-card hm-kpi hm-k2">
          <span className="hm-old"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2z M9 10h6m-6 4h4"/></svg>Contas a pagar</span>
          <div className="hm-new"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2z M9 10h6m-6 4h4"/></svg>Contas a pagar</span><strong>R$ 980</strong></div>
        </div>
        <div className="hm-card hm-chart">
          <b><span className="hm-old"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2h9l5 5v15H5z M14 2v6h5M8 12h8m-8 4h8m-5-4v7"/></svg>Vendas</span><span className="hm-new">Vendas na semana</span></b>
          <div className="hm-plot">
            <div className="hm-col hm-c0"><div className="hm-bar"></div><span className="hm-new">Seg</span></div>
            <div className="hm-col hm-c1"><div className="hm-bar"></div><span className="hm-new">Ter</span></div>
            <div className="hm-col hm-c2"><div className="hm-bar"></div><span className="hm-new">Qua</span></div>
            <div className="hm-col hm-c3"><div className="hm-bar"></div><span className="hm-new">Qui</span></div>
            <div className="hm-col hm-c4"><div className="hm-bar"></div><span className="hm-new">Sex</span></div>
            <div className="hm-col hm-c5"><div className="hm-bar"></div><span className="hm-new">Sáb</span></div>
            <div className="hm-col hm-c6"><div className="hm-bar"></div><span className="hm-new">Dom</span></div>
          </div>
        </div>
        <div className="hm-card hm-tasks">
          <span className="hm-old"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18v13H9l-6 4z M7 9h10m-10 4h6"/></svg>Pedido por mensagem</span>
          <div className="hm-new"><b>Tarefas</b>
            <div className="hm-task"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></i>Lançar pedido</div>
            <div className="hm-task"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></i>Repor estoque</div>
            <div className="hm-task"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></i>Pagar contas</div>
          </div>
        </div>
        <div className="hm-sent"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10L21 3l-7 18-3-8z M11 13L21 3"/></svg>Relatório enviado</div>
        <span className="hm-caption">Dados fictícios</span>
        <div className="hm-beam"></div>
      </div>
      <button type="button" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6"/></svg>Ver de novo</button>
    </div>
  );
};

