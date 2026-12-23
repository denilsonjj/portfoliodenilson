import * as React from "react";
import "./problem-showcase.css";

const problems = [
  {
    title: "O estoque da planilha nunca bate com o da loja.",
    solution: "Cada venda já baixa o estoque sozinha.",
    href: "/servicos?servico=planilhas#catalogo",
    subject: "controle de estoque com planilhas",
    heading: "Controle de estoque",
    icon: "box",
  },
  {
    title: "Só descubro como foi o mês depois que ele acabou.",
    solution: "Você acompanha o mês enquanto ele acontece.",
    href: "/servicos/dashboards-power-bi-looker-studio",
    subject: "acompanhamento de vendas com painéis",
    heading: "Vendas do mês",
    icon: "chart",
  },
  {
    title: "Perco horas copiando dados de um lugar para outro.",
    solution: "O que é repetitivo passa a rodar sozinho.",
    href: "/servicos/automacao-google-sheets-apps-script",
    subject: "automação da transferência de dados",
    heading: "Transferência de dados",
    icon: "link",
  },
  {
    title: "Cada pessoa da equipe anota os pedidos de um jeito.",
    solution: "Todo pedido entra igual e todo mundo vê a etapa.",
    href: "/servicos/sistemas-sob-medida-recife",
    subject: "gestão de pedidos com um sistema sob medida",
    heading: "Pedidos da equipe",
    icon: "orders",
  },
] as const;

const paths = {
  box: "M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5v4",
  chart: "M3 3v18h18M7 16v-3m5 3V9m5 7v-5M6 9l5-5 5 2 5-4",
  orders: "M7 5H4v17h16V5h-3M8 3h8v4H8zM8 12h8m-8 5h5",
  sheet: "M3 4h18v16H3zM3 9h18M3 14h18M10 9v11",
  shop: "M3 10l2-6h14l2 6M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 13v7h14v-7M9 20v-5h6v5",
  receipt: "M5 21V3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2zM9 10h6m-6 4h4",
  check: "M4 12l5 5L20 6",
  warn: "M12 8v5m0 3v.2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",
  sync: "M4 9a8.5 8.5 0 0 1 15-3l2 3m0-5v5h-5M20 15a8.5 8.5 0 0 1-15 3l-2-3m0 5v-5h5",
  link: "M9 15l6-6M10 6l2-2a5.65 5.65 0 0 1 8 8l-2 2M6 10l-2 2a5.65 5.65 0 0 0 8 8l2-2",
  arrow: "M3 12h17m-7-7 7 7-7 7",
  pause: "M8 5v14M16 5v14",
  play: "M6 4v16l13-8z",
  note: "M4 3h16v12l-6 6H4zM14 21v-6h6M8 8h8m-8 4h4",
  book: "M5 3h15v18H5zM3 7h4m-4 5h4m-4 5h4m4-9h5",
  message: "M3 4h18v13H9l-6 4zM7 9h10m-10 4h6",
  bell: "M4 17h16l-2-3V9a6 6 0 0 0-12 0v5zM10 20q2 3 4 0M12 3V2",
  wallet: "M20 9V6H6a2 2 0 0 1 0-4h11v4M4 4v14a2 2 0 0 0 2 2h14v-5M14 10h7v5h-7a2.5 2.5 0 0 1 0-5z",
};

function Icon({ name }: { name: keyof typeof paths }) {
  return <svg className="ps-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function Status({ before, during, after, alert = false }: {
  before: string; during: string; after: string; alert?: boolean;
}) {
  return (
    <div className="ps-status">
      <span className="ps-anim ps-before"><Icon name="warn" />{before}</span>
      <span className="ps-anim ps-during"><Icon name="sync" />{during}</span>
      <span className="ps-anim ps-after"><Icon name={alert ? "bell" : "check"} />{after}</span>
    </div>
  );
}

function Spreadsheet() {
  return (
    <svg className="ps-art" viewBox="0 0 160 94">
      <rect x="12" y="6" width="136" height="82" rx="7" fill="#121f32" stroke="#48617f" />
      <path d="M13 22V13Q13 7 20 7H140Q147 7 147 13V22" fill="#253c59" />
      <path d="M12 22h136M12 44h136M12 66h136M33 22v66m70-66v66" stroke="#39516b" />
      <path d="M21 14h16m-15 19h2m-2 22h2m-2 22h2M44 33h34M44 55h46M44 77h26m41-44h17m-17 44h23"
        stroke="#7993b3" strokeWidth="4" strokeLinecap="round" />
      <g className="ps-anim ps-cell">
        <path d="M103 44h45v22h-45z" fill="#2563eb" fillOpacity=".44" stroke="#35e7ff" strokeWidth="2" />
        <path d="M112 55h20" stroke="#97f7ff" strokeWidth="4" strokeLinecap="round" />
        <rect x="145" y="63" width="7" height="7" rx="1" fill="#35e7ff" />
      </g>
    </svg>
  );
}

function Shelf() {
  return (
    <svg className="ps-art" viewBox="0 0 160 94" strokeLinejoin="round">
      <path d="M9 10h142M9 86h142" fill="none" stroke="#536f91" strokeWidth="5" strokeLinecap="round" />
      {[0, 1, 2].map(i => (
        <g key={i} transform={`translate(${4 + 39 * i} 0)`}>
          <path d="M31 10a5 5 0 1 1 7 5v5L14 32h48L38 20" fill="none" stroke="#90accb" strokeWidth="2.2" />
          <g className={i === 2 ? "ps-anim ps-shirt" : undefined}>
            <path d="M26 25L12 31 3 47l13 8 4-7v30h36V48l4 7 13-8-9-16-14-6z"
              stroke={["#5879ad","#649aff","#71ebff"][i]} strokeWidth="1.6"
              fill={["#243d68","#2453af","#2563eb"][i]} />
            <path d="M26 25c1 15 23 15 24 0" fill="#101e35" stroke="#98cfff" strokeWidth="2.4" />
            <path d="M34 40h8M21 73h34M6 43l12 8m40 0 12-8" stroke="#baddff" strokeOpacity=".52" strokeWidth="1.6" />
            <path d="M22 49l3-8v31h-3zM54 49l-3-8v31h3z" fill="#061a51" opacity=".28" />
          </g>
        </g>
      ))}
    </svg>
  );
}

function Stock() {
  return (
    <>
      <div className="ps-body ps-stock">
        {[true, false].map(sheet => (
          <div key={String(sheet)} className="ps-window ps-inventory">
            <div className="ps-label"><Icon name={sheet ? "sheet" : "shop"} />{sheet ? "Planilha" : "Prateleira"}</div>
            {sheet ? <Spreadsheet /> : <Shelf />}
            <div className="ps-count">
              {sheet && <b className="ps-anim ps-wrong">42</b>}
              <b className={`ps-anim ps-first ${sheet ? "ps-correct" : ""}`}>37</b>
              <b className="ps-anim ps-last">36</b>
            </div>
            <span>camisetas</span>
          </div>
        ))}
        <div className="ps-balance">
          <span className="ps-anim ps-diff">≠</span>
          <span className="ps-anim ps-match"><Icon name="check" /></span>
        </div>
        <svg className="ps-wires" viewBox="0 0 320 40" preserveAspectRatio="none">
          {["M160 38V30Q160 20 150 20H16Q6 20 6 10V0", "M160 38V30Q160 20 170 20H304Q314 20 314 10V0"].map(d => (
            <g key={d}>
              <path d={d} /><path className="ps-anim ps-connected" d={d} pathLength="1" />
              <path className="ps-anim ps-pulse" d={d} pathLength="1" />
            </g>
          ))}
        </svg>
        <div className="ps-pos ps-window">
          <Icon name="receipt" />Caixa 01
          <div className="ps-sale">
            <span className="ps-anim ps-idle">Aguardando</span>
            <span className="ps-anim ps-sold">1 camiseta</span>
          </div>
        </div>
      </div>
      <Status before="Diferença de 5 unidades" during="Venda registrada no caixa" after="Estoque sincronizado" />
    </>
  );
}

function Month() {
  const heights = [12, 19, 24, 29, 37, 40, 46, 54, 60, 65, 71, 93];
  return (
    <>
      <div className="ps-body ps-month">
        <div className="ps-window ps-report">
          <div className="ps-report-title">Faturamento <span>Junho</span></div>
          <div className="ps-plot">
            <div className="ps-goal"><span>Meta</span></div>
            {heights.map((h, i) => (
              <div className="ps-column" key={i} style={{ "--i": i } as React.CSSProperties}>
                <div className="ps-anim ps-bar" style={{ height: h + "%" }} />
                <span className="ps-anim ps-day">{i + 1}</span>
              </div>
            ))}
            <div className="ps-anim ps-question">?</div>
            <div className="ps-anim ps-marker" />
            <div className="ps-calendar">
              {[12, 9, 5, 1].map(day => <div key={day} className="ps-anim ps-leaf"><span>JUN</span>{day}</div>)}
            </div>
          </div>
        </div>
      </div>
      <Status before="Mês sem acompanhamento" during="Organizando as vendas por dia" after="Dia 12 · Meta atingida" alert />
    </>
  );
}

const sales = [["482", "84,00"], ["483", "125,00"], ["484", "67,00"], ["485", "212,00"], ["486", "90,00"]];

function Transfer() {
  return (
    <>
      <div className="ps-body ps-copy">
        {[true, false].map(source => (
          <div key={String(source)} className="ps-window ps-file">
            <div className="ps-label"><Icon name={source ? "sheet" : "wallet"} />{source ? "Vendas" : "Financeiro"}</div>
            <div className="ps-table">
              <div><span>Nº</span><span>Total (R$)</span></div>
              {sales.map(([id, price], i) => (
                <div key={id} style={{ "--i": i } as React.CSSProperties}>
                  {[id, price].map(value => <span key={value}>
                    {source && i === 0 && <i className="ps-anim ps-selection" />}
                    <span className={source ? "" : "ps-anim ps-paste"}>{value}</span>
                  </span>)}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="ps-anim ps-bridge"><span><Icon name="link" /></span></div>
        <div className="ps-anim ps-pointer"><svg className="ps-anim ps-drop" viewBox="0 0 32 36">
          <path d="M3 2l25 16-11 2 6 11-6 3-6-12-8 8z" stroke="#06080d" strokeWidth="2.2" fill="#f4f9ff" strokeLinejoin="round" />
        </svg></div>
        <div className="ps-time">
          <svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" /><path d="M20 20l-7-4" /><path className="ps-anim ps-hand" d="M20 20V7" /></svg>
          <div>{["00:00", "00:18", "00:36", "00:54", "01:12"].map(t => <span className="ps-anim" key={t}>{t}</span>)}</div>
        </div>
      </div>
      <Status before="Copiando célula por célula" during="Conectando as planilhas" after="5 linhas transferidas" />
    </>
  );
}

function Orders() {
  return (
    <>
      <div className="ps-body ps-orders">
        <div className="ps-anim ps-lanes" />
        <div className="ps-anim ps-board">
          <i className="ps-anim ps-path" />
          {["Recebido", "Em produção", "Pronto"].map(label => (
            <div key={label}><span className="ps-anim"><Icon name="check" /></span>{label}</div>
          ))}
        </div>
        {(["note", "message", "book"] as const).map((name, i) => (
          <div className={`ps-anim ps-ticket ps-${name}`} key={name}>
            <div className={i === 1 ? "ps-anim ps-origin" : "ps-origin"}><Icon name={name} />{["Papel", "Mensagem", "Caderno"][i]}</div>
            {i === 1 && <div className="ps-anim ps-ticket-head"><Icon name="box" />Pedido</div>}
            <strong>#128</strong>
            <div className="ps-details">
              <span>Bia</span><span className={i === 1 ? "ps-anim ps-qty" : ""}>{i === 1 ? "10 kits" : "12 kits"}</span>
              {i === 1 && <span className="ps-anim ps-fixed">12 kits</span>}
              <span>{i === 2 ? "17h" : "15h"}</span>
            </div>
          </div>
        ))}
      </div>
      <Status before="Mesmo pedido, informações diferentes" during="Unificando o pedido" after="Pedido #128 pronto" />
    </>
  );
}

const scenes = [Stock, Month, Transfer, Orders];

function Scene({ index }: { index: number }) {
  const Content = scenes[index];
  return (
    <div className={`ps-scene ps-s${index}`}>
      <div className="ps-heading"><Icon name={problems[index].icon} />{problems[index].heading}</div>
      <Content />
    </div>
  );
}

// A linha de progresso é o relógio da cena. A pausa preserva o tempo de todo o conjunto.
function connect(root: HTMLDivElement, select: (index: number) => void) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const toggle = root.querySelector<HTMLButtonElement>(".ps-toggle")!;
  const rows = Array.from(root.querySelectorAll<HTMLButtonElement>(".ps-title"));
  let visible = !("IntersectionObserver" in window);
  let paused = false;

  function refresh() {
    root.toggleAttribute("data-still", motion.matches);
    root.toggleAttribute("data-paused", paused || !visible || document.hidden || root.querySelector(".ps-link:focus-visible") !== null);
    toggle.setAttribute("aria-label", paused ? "Retomar animação" : "Pausar animação");
    toggle.setAttribute("aria-pressed", String(paused));
  }

  function click(event: MouseEvent) {
    const button = (event.target as Element).closest("button");
    if (!button) return;
    if (button === toggle) {
      paused = !paused;
      refresh();
    } else if (button.dataset.index !== undefined) {
      root.querySelector("[data-shown]")?.removeAttribute("data-shown");
      if (button.getAttribute("aria-pressed") === "true") {
        root.getAnimations({ subtree: true }).forEach(animation => { animation.currentTime = 0; });
      } else {
        select(Number(button.dataset.index));
      }
    }
  }

  function reveal(event: AnimationEvent) {
    const target = event.target as Element;
    if (target.classList.contains("ps-answer")) target.setAttribute("data-shown", "");
  }

  function end(event: AnimationEvent) {
    if (event.animationName !== "ps-progress" || motion.matches) return;
    const index = rows.findIndex(row => row.getAttribute("aria-pressed") === "true");
    root.querySelector("[data-shown]")?.removeAttribute("data-shown");
    select((index + 1) % rows.length);
  }

  const observer = visible ? undefined : new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  observer?.observe(root);
  root.setAttribute("data-ready", "");
  refresh();
  root.addEventListener("click", click);
  root.addEventListener("animationstart", reveal);
  root.addEventListener("animationend", end);
  root.addEventListener("focusin", refresh);
  root.addEventListener("focusout", refresh);
  document.addEventListener("visibilitychange", refresh);
  motion.addEventListener("change", refresh);
  return () => {
    observer?.disconnect();
    root.removeEventListener("click", click);
    root.removeEventListener("animationstart", reveal);
    root.removeEventListener("animationend", end);
    root.removeEventListener("focusin", refresh);
    root.removeEventListener("focusout", refresh);
    document.removeEventListener("visibilitychange", refresh);
    motion.removeEventListener("change", refresh);
    root.removeAttribute("data-ready");
  };
}

export const ProblemShowcase = () => {
  const [active, setActive] = React.useState(0);
  const root = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => connect(root.current!, setActive), []);

  return (
    <div className="problem-showcase" ref={root} role="group" aria-label="Problemas e soluções">
      <div className="ps-layout">
        <div className="ps-stage">
          <div className="ps-screen" aria-hidden="true"><Scene key={active} index={active} /></div>
          <button type="button" className="ps-toggle" aria-label="Pausar animação" aria-pressed="false">
            <Icon name="pause" /><Icon name="play" />
          </button>
        </div>
        <div className="ps-list">
          {problems.map((item, i) => (
            <div key={item.href} className="ps-item" data-active={i === active}>
              <button type="button" className="ps-title" data-index={i} aria-pressed={i === active}>
                <span aria-hidden="true">0{i + 1}</span>{item.title}
              </button>
              <div className="ps-answer">
                <div>{item.solution}</div>
                <a className="ps-link" href={item.href} aria-label={`Quero resolver isso: ${item.subject}`}>
                  Quero resolver isso <Icon name="arrow" />
                </a>
              </div>
              <div className="ps-track" aria-hidden="true"><div /></div>
            </div>
          ))}
        </div>
        <div className="ps-markers" role="group" aria-label="Escolher cena">
          {problems.map((item, i) => (
            <button key={item.href} type="button" data-index={i} aria-pressed={i === active} aria-label={item.title} />
          ))}
        </div>
      </div>
    </div>
  );
};
