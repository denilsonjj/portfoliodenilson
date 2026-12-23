import * as React from "react";
import "./hero-motion.css";

const days = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
const sales = [680, 1040, 890, 1380, 1170, 1780, 1480];
const total = sales.reduce((sum, value) => sum + value, 0);
const money = (value: number) => "R$ " + value.toLocaleString("pt-BR");
const filename = "Relatório da semana.pdf";

const paths = {
  layers: "M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5",
  date: "M4 5h16v16H4z M8 3v4m8-4v4M4 10h16",
  sheet: "M5 2h9l5 5v15H5z M14 2v6h5M8 12h8m-8 4h8m-5-4v7",
  box: "M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5m-9 5v10M8 4.5l9 5",
  bill: "M5 21V3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2z M9 10h6m-6 4h4",
  note: "M3 4h18v13H9l-6 4z M7 9h10m-10 4h6",
  up: "M5 17 18 4M7 4h11v11",
  check: "M5 12l5 5L20 7",
  mail: "M2 5h20v14H2z M2 6l10 7L22 6",
  send: "M3 10L21 3l-7 18-3-8z M11 13L21 3",
  clip: "M20 11 11 20a5.66 5.66 0 0 1-8-8L13 2a4.24 4.24 0 0 1 6 6L9 18a2.83 2.83 0 0 1-4-4l9-9",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
  read: "M1 12l5 5L16 7M9 14l3 3L23 6",
  people: "M3 20v-2a6 5 0 0 1 12 0v2 M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 4a3 3 0 0 1 0 6m1 3q5 1 4 7",
};

const Icon = ({ name }: { name: keyof typeof paths }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>
);

const Attachment = () => (
  <div className="hm-attachment">
    <span className="hm-paper">PDF</span>
    <div>{filename}<small>1 página · 248 KB</small></div>
    <Icon name="download" />
  </div>
);

const Delivery = () => (
  <div className="hm-delivery">
    <svg className="hm-routes" viewBox="0 0 100 100" preserveAspectRatio="none">
      <path pathLength="1" d="M50 23V26Q50 30 46 30H30Q26 30 26 35V39" />
      <path pathLength="1" d="M50 23V26Q50 30 54 30H70Q74 30 74 35V39" />
      <path pathLength="1" d="M50 19V28" />
      <path pathLength="1" d="M50 19V20Q50 23 54 23H90Q94 23 94 27V67" />
    </svg>
    <div className="hm-report">
      <div>{filename}<small>PDF · 248 KB</small></div>
    </div>
    <div className="hm-window hm-mail">
      <div className="hm-title"><Icon name="mail" />E-mail<span className="hm-dots" /></div>
      <div className="hm-fields">
        <div><span>Para</span><b>Gerência</b></div>
        <div><span>Assunto</span>Relatório da semana</div>
      </div>
      <Attachment />
      <div className="hm-status">
        <span><Icon name="send" />Enviando…</span>
        <span><Icon name="check" />Enviado às 08:00</span>
        <Icon name="clip" />
      </div>
    </div>
    <div className="hm-window hm-chat">
      <div className="hm-title"><i><Icon name="people" /></i>Gerência<span className="hm-dots" /></div>
      <div className="hm-today">Hoje</div>
      <div className="hm-bubble">
        <Attachment />
        <div>Relatório da semana pronto</div>
        <div className="hm-time">08:00<span><Icon name="read" /><Icon name="read" /></span></div>
      </div>
    </div>
    <div className="hm-flight hm-left"><span className="hm-paper">PDF</span></div>
    <div className="hm-flight hm-right"><span className="hm-paper">PDF</span></div>
  </div>
);

// O relógio é compartilhado por todas as animações CSS, inclusive na pausa.
function watchScene(root: HTMLDivElement) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let ready = false;
  let visible = !("IntersectionObserver" in window);
  let started = false;
  let timer: number | undefined;
  let observer: IntersectionObserver | undefined;

  function sync() {
    if (motion.matches) {
      delete root.dataset.phase;
      started = false;
      return;
    }
    const run = ready && visible && !document.hidden;
    if (run) started = true;
    root.dataset.phase = run ? "play" : "wait";
  }

  function afterLoad() {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const elapsed = nav?.loadEventEnd ? performance.now() - nav.loadEventEnd : 0;
    timer = window.setTimeout(() => {
      ready = true;
      sync();
    }, Math.max(0, 600 - elapsed));
  }

  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(entries => {
      const ratio = entries[entries.length - 1].intersectionRatio;
      visible = started ? ratio > 0 : ratio >= 0.4;
      sync();
    }, { threshold: [0, 0.001, 0.4] });
    observer.observe(root);
  }
  if (document.readyState === "complete") afterLoad();
  else window.addEventListener("load", afterLoad, { once: true });
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  sync();

  return () => {
    observer?.disconnect();
    window.clearTimeout(timer);
    window.removeEventListener("load", afterLoad);
    document.removeEventListener("visibilitychange", sync);
    motion.removeEventListener("change", sync);
    delete root.dataset.phase;
  };
}

export const HeroMotion = () => {
  const scene = React.useRef<HTMLDivElement | null>(null);
  const mount = React.useCallback((node: HTMLDivElement | null) => {
    scene.current = node;
    if (node) node.dataset.phase = "wait";
  }, []);
  React.useEffect(() => {
    if (scene.current) return watchScene(scene.current);
  }, []);

  return (
    <div className="hero-motion" ref={mount}>
      <span className="hm-sr">Planilhas e recados se organizam em um painel de gestão. O relatório semanal em PDF segue automaticamente para a gerência por e-mail e WhatsApp.</span>
      <div className="hm-scene" aria-hidden="true">
        <div className="hm-stage">
          <Delivery />
          <div className="hm-board">
            <div className="hm-head"><Icon name="layers" />Visão geral<span><Icon name="date" />Últimos 7 dias</span></div>
            <div className="hm-card hm-kpi hm-k0">
              <span className="hm-old"><Icon name="sheet" />vendas_final_v3.xlsx</span>
              <div className="hm-new">
                <span>Vendas da semana</span><strong>{money(total)}</strong>
                <small><Icon name="up" />3,4%<span> na semana</span></small>
              </div>
            </div>
            <div className="hm-card hm-kpi hm-k1">
              <span className="hm-old"><Icon name="box" />Estoque</span>
              <div className="hm-new">
                <span>Estoque</span><strong>126 itens</strong><small>1 em atenção</small>
              </div>
            </div>
            <div className="hm-card hm-kpi hm-k2">
              <span className="hm-old"><Icon name="bill" />Contas a pagar</span>
              <div className="hm-new">
                <span>Contas a pagar</span><strong>R$ 980</strong><small>Vence hoje</small>
              </div>
            </div>
            <div className="hm-card hm-chart">
              <b><span className="hm-old"><Icon name="sheet" />Vendas</span><span className="hm-new">Vendas por dia</span></b>
              <div className="hm-plot">
                {sales.map((amount, i) => (
                  <div key={days[i]} className="hm-col" style={{ "--i": i, "--h": amount / 1900 } as React.CSSProperties}>
                    <div className="hm-bar" />
                    <span className="hm-new">{days[i]}</span>
                    <span className="hm-amount">{money(amount)}</span>
                    {i === 5 && <span className="hm-tip">{money(amount)}</span>}
                  </div>
                ))}
                <svg className="hm-cursor" viewBox="0 0 24 24"><path d="M3 2L21 14 13 15 9 22Z" /></svg>
              </div>
            </div>
            <div className="hm-card hm-tasks">
              <span className="hm-old"><Icon name="note" />Pedido por mensagem</span>
              <div className="hm-new"><b>Tarefas</b>
                {["Lançar pedido", "Repor estoque", "Pagar contas"].map((task, i) => (
                  <div key={task} className="hm-task"><i><Icon name="check" /></i>
                    <div>{task}<small>{["Ana", "Bruno", "Lia"][i]}</small></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hm-beam" />
          </div>
        </div>
        <div className="hm-steps">
          <div className="hm-track" />
          <span>Dados soltos</span><span>Painel pronto</span><span>Relatório enviado</span>
        </div>
      </div>
    </div>
  );
};
