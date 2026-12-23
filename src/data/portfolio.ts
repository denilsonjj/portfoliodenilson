import { siteContent } from "./siteContent";

export const portfolioSeo = {
  title: "Portfólio de sistemas, dashboards e automações | Denilson Junior",
  description: "Denilson Junior desenvolve sistemas, dashboards e automações na Grande Recife. Veja projetos entregues para RH, logística, gestão financeira e vendas.",
};

export const services = [
  { id: "sistemas", title: "Sistemas sob medida", description: "Cadastros, permissões e rotinas reunidos em um sistema que acompanha o jeito da sua empresa trabalhar." },
  { id: "dashboards", title: "Dashboards e dados", description: "Indicadores de vendas, estoque ou finanças em um painel que facilita a leitura e a comparação." },
  { id: "automacoes", title: "Automação de processos", description: "Integrações e rotinas que reduzem a digitação repetitiva e mantêm suas ferramentas sincronizadas." },
] as const;

export type ServiceId = (typeof services)[number]["id"];

export const webService = {
  id: "sites",
  title: "Sites e lojas virtuais",
  description: "Sites institucionais, landing pages e lojas virtuais para apresentar sua empresa, captar contatos ou vender online.",
  href: "/servicos#catalogo",
} as const;

export const contactInterests = [
  ...services,
  { id: "agentes-ia", title: "Agentes de IA" },
  webService,
] as const;

export type ContactInterestId = (typeof contactInterests)[number]["id"];

export const budgetOptions = [
  "Até R$ 400",
  "R$ 400 a R$ 700",
  "R$ 700 a R$ 1.500",
  "R$ 1.500 a R$ 3.000",
  "Acima de R$ 3.000",
  "Ainda não defini",
] as const;

/** Sites não têm página de serviço própria: apontam para o catálogo. */
export type ProjectServiceId = ServiceId | typeof webService.id;

export type ProjectImage = { src: string; width: number; height: number; alt: string };

type ProjectVisual = "site" | "finance" | "sales" | "logistics" | "planner" | "email" | "support" | "recruiting" | "system" | "labels";

export type Project = {
  slug: string;
  service: ProjectServiceId;
  category: string;
  title: string;
  searchTitle?: string;
  summary: string;
  stack: readonly string[];
  visual: ProjectVisual;
  image?: ProjectImage;
  /** Mesma página aberta no celular. */
  phone?: ProjectImage;
  /** Painel desenhado para o site, e não a tela entregue. */
  illustrated?: boolean;
  liveUrl?: string;
  challenge: string;
  solution: string;
  result?: string;
  review?: { quote: string; rating: number };
};

export const featuredProjects: readonly Project[] = [
  {
    slug: "planner-rh-apps-script",
    service: "automacoes",
    category: "Automação de RH",
    title: "Planner de RH com Apps Script",
    summary: "Planner de RH entregue como planilha automatizada no Google Sheets com Apps Script.",
    stack: ["Google Sheets", "Apps Script"],
    visual: "planner",
    challenge: "Estruturar o planejamento de RH em uma planilha que pudesse incorporar automações à rotina.",
    solution: "Criação de um planner em Google Sheets com automações em Apps Script. As vagas aparecem por etapa, com avisos do que passou do prazo, e cada alteração é salva na planilha.",
    image: { src: "/images/projetos/planner-rh.webp", width: 1600, height: 706, alt: "Planner de RH com vagas separadas por etapa, prazos do comitê e avisos de atraso." },
  },
  {
    slug: "sistema-financeiro-google-sheets",
    service: "sistemas",
    category: "Gestão financeira",
    title: "Sistema financeiro gerencial no Google Sheets",
    summary: "Uma solução de gestão financeira construída em Google Sheets para acompanhar a operação em uma ferramenta familiar.",
    stack: ["Google Sheets"],
    visual: "finance",
    challenge: "Organizar o acompanhamento financeiro em uma ferramenta que pudesse fazer parte da rotina de gestão.",
    solution: "Desenvolvimento de um sistema financeiro gerencial em Google Sheets, com filtros por período, contas a pagar e a receber, alertas e gráficos em uma tela só.",
    image: { src: "/images/projetos/gestao-financeira.webp", width: 1400, height: 1039, alt: "Painel financeiro no Google Sheets com filtros, receitas, despesas, contas a receber e a pagar, alertas e gráficos." },
  },
  {
    slug: "site-terra-do-leste",
    service: "sites",
    category: "Site",
    title: "Site Terra do Leste",
    searchTitle: "Site para criador de cães",
    summary: "Site para um criador de golden retriever e chihuahua, com filhotes disponíveis, matrizes e contato direto pelo WhatsApp.",
    stack: [],
    visual: "site",
    challenge: "Apresentar a criação e os filhotes disponíveis em um lugar só, com caminho curto até a conversa.",
    solution: "Desenvolvimento de um site com páginas para filhotes disponíveis e para matrizes e padreadores, adaptado ao celular e com botão de WhatsApp.",
    image: { src: "/images/projetos/terra-do-leste.webp", width: 1200, height: 750, alt: "Página inicial do site Terra do Leste Kennel, com foto de dois filhotes de golden retriever." },
    phone: { src: "/images/projetos/terra-do-leste-celular.webp", width: 390, height: 844, alt: "O site Terra do Leste aberto no celular." },
    liveUrl: "https://canilterradoleste.com.br",
  },
  {
    slug: "site-dani-therapies",
    service: "sites",
    category: "Site multilíngue",
    title: "Site Dani Therapies",
    searchTitle: "Site multilíngue em quatro idiomas",
    summary: "Site em português, inglês, espanhol e holandês para apresentar sessões e cursos online.",
    stack: [],
    visual: "site",
    challenge: "Atender pessoas que falam idiomas diferentes sem manter um site separado para cada idioma.",
    solution: "Desenvolvimento de um site com sessões, cursos, blog e contato em quatro idiomas. O visitante troca o idioma no topo e cada versão tem endereço próprio.",
    image: { src: "/images/projetos/dani-therapies.webp", width: 1200, height: 750, alt: "Página inicial do site Dani Therapies em português, com menu, seletor de idioma e botão para agendar consulta." },
    phone: { src: "/images/projetos/dani-therapies-celular.webp", width: 390, height: 844, alt: "O site Dani Therapies em inglês, aberto no celular." },
    liveUrl: "https://danitherapies.com/pt",
  },
  {
    slug: "dashboards-revenda-ambev",
    service: "dashboards",
    category: "Gestão logística",
    title: "Dashboard de gestão logística",
    searchTitle: "Dashboard de logística para revenda Ambev",
    summary: "Painel de indicadores logísticos desenvolvido para acompanhar a operação de uma revenda Ambev.",
    stack: [],
    visual: "logistics",
    challenge: "Dar à equipe da revenda uma visão dos indicadores usados no acompanhamento da operação logística.",
    solution: "Desenvolvimento de um dashboard de gestão logística para a rotina de acompanhamento da revenda Ambev.",
    image: { src: "/images/projetos/logistica-ambev.webp", width: 1200, height: 772, alt: "Painel logístico com entregas do dia, prazo, devoluções e andamento por rota." },
    illustrated: true,
  },
  {
    slug: "automacao-emails-vagas",
    service: "automacoes",
    category: "Automação de processos",
    title: "Automação de envio de e-mails baseada em dados",
    searchTitle: "Automação de envio de e-mails a partir de planilha",
    summary: "Fluxo de envio de e-mails que usa os registros de uma planilha como fonte de dados.",
    stack: [],
    visual: "email",
    challenge: "Usar os dados de uma planilha para acionar comunicações por e-mail. Neste projeto, a fonte era uma planilha de vagas.",
    solution: "Implementação de um fluxo que lê os registros e automatiza o envio dos e-mails correspondentes.",
  },
  {
    slug: "financeiro-escritorio-advocacia",
    service: "sistemas",
    category: "Gestão financeira",
    title: "Solução financeira para escritório de advocacia",
    summary: "Ferramenta de gestão desenvolvida para organizar a rotina financeira de um escritório de advocacia.",
    stack: [],
    visual: "finance",
    challenge: "Honorário parcelado, custas adiantadas e despesa fixa se misturam, e fica difícil saber o que cada mês realmente deixou.",
    solution: "Desenvolvimento de uma ferramenta de gestão financeira para a rotina do escritório.",
    image: { src: "/images/projetos/financeiro-advocacia.webp", width: 1000, height: 771, alt: "Painel de fluxo de caixa com saldo do mês, entradas, saídas e lançamentos do escritório." },
    illustrated: true,
    review: { quote: "Resolveu meu gargalo em relação a gestão financeira com o aplicativo/planilha desenvolvida por ele.", rating: 5 },
  },
  {
    slug: "sistema-assistencia-tecnica",
    service: "sistemas",
    category: "Sistema sob medida",
    title: "Sistema para assistência técnica",
    summary: "Sistema sob medida para a operação de assistência técnica, com ajustes conforme as solicitações do cliente.",
    stack: [],
    visual: "support",
    challenge: "Atender às necessidades específicas da assistência técnica com uma solução adaptada à operação.",
    solution: "Desenvolvimento do sistema e implementação dos ajustes solicitados durante o projeto.",
    review: { quote: "Atendeu todas as expectativas, foi atencioso e fez todas as mudanças solicitadas", rating: 5 },
  },
  {
    slug: "dashboards-looker-studio",
    service: "dashboards",
    category: "Indicadores de RH",
    title: "Dashboard de recrutamento e seleção",
    searchTitle: "Dashboard de recrutamento e seleção em Looker Studio",
    summary: "Painéis em Looker Studio para acompanhar o funil de contratação, da triagem à contratação final, com métricas de SLA e geolocalização.",
    stack: ["Looker Studio"],
    visual: "recruiting",
    challenge: "Dar ao RH visibilidade sobre o andamento dos candidatos e os prazos de cada etapa, da triagem à contratação.",
    solution: "Desenvolvimento de painéis no Looker Studio que reúnem o funil de seleção, métricas de SLA e a distribuição geográfica dos candidatos.",
    review: { quote: "entendeu minha necessidade extremamente rápido, sem precisar de muitas explicações, me entregou no prazo", rating: 5 },
  },
];

export const pastProjects: readonly Project[] = [
  {
    ...siteContent.cases.items[0],
    slug: "sistema-web",
    service: "sistemas",
    category: "Sistema web",
    title: "De protótipo a sistema web",
    summary: "Migração para React e Supabase com telas, regras e dados organizados para o uso diário.",
    stack: ["React", "Supabase"],
    visual: "system",
  },
  {
    ...siteContent.cases.items[1],
    slug: "etiquetas-medicas",
    service: "automacoes",
    category: "Automação",
    title: "Emissão de etiquetas médicas",
    summary: "Cadastro e emissão de etiquetas reunidos em um fluxo padronizado em Python.",
    stack: ["Python"],
    visual: "labels",
  },
  {
    ...siteContent.cases.items[2],
    slug: "dashboard-supermercados",
    service: "dashboards",
    category: "Dashboard",
    title: "Indicadores para supermercados",
    summary: "Um painel em Excel para comparar resultados que antes estavam espalhados em planilhas.",
    stack: ["Excel"],
    visual: "sales",
  },
  {
    slug: "dashboard-vendas-power-bi",
    service: "dashboards",
    category: "Business intelligence",
    title: "Dashboard de vendas em Power BI",
    summary: "Painel de vendas desenvolvido em Power BI para uma demanda com prazo urgente.",
    stack: ["Power BI"],
    visual: "sales",
    challenge: "Montar um painel de vendas em Power BI com prazo curto para a entrega.",
    solution: "Desenvolvimento de um dashboard em Power BI para consulta dos indicadores de vendas.",
    review: { quote: "Gostei demais.", rating: 5 },
  },
];

export const projects = [...featuredProjects, ...pastProjects];

export const projectLabel = ({ category, stack }: Project) => [category, stack.join(" + ")].filter(Boolean).join(" · ");

export const projectPath = (project: Project) => `/projetos/${project.slug}`;

export const projectSeo = (project: Project) => ({
  title: `${project.searchTitle ?? project.title} | Denilson Junior`,
  description: project.summary,
});
