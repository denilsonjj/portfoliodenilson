import { projects, type Project } from "./portfolio";
import { servicePath } from "./servicePages";

const findProject = (slug: string): Project => {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Projeto ausente em portfolio.ts: ${slug}`);
  return project;
};

export const homeNav = [
  { id: "cases", label: "Projetos", href: "#cases" },
  { id: "solucoes", label: "Serviços e preços", href: "#solucoes" },
  { id: "metodologia", label: "Como funciona", href: "#metodologia" },
  { id: "faq", label: "Dúvidas", href: "#faq" },
  { id: "portfolio", label: "Portfólio", href: "/portfolio" },
] as const;

export type CarouselProject = {
  name: string;
  title: string;
  delivered: string;
  tool: string;
  project: Project;
  message?: string;
} & (
  | { kind: "planner" | "sheet"; windowLabel: string }
  | { kind: "site"; windowLabel: string }
  | { kind: "quote"; quote: string }
);

const technicalSupport = findProject("sistema-assistencia-tecnica");

// Títulos na linguagem do cliente. Nas telas de planner e financeiro, nomes e valores são de exemplo para preservar os clientes.
export const carouselProjects: readonly CarouselProject[] = [
  {
    kind: "planner",
    name: "Planner de RH",
    title: "Em que etapa cada vaga parou?",
    delivered: "Um planner que mostra as vagas por etapa, avisa o que passou do prazo e salva tudo na planilha do RH.",
    tool: "Google Sheets e Apps Script",
    project: findProject("planner-rh-apps-script"),
    windowLabel: "Planner por status",
  },
  {
    kind: "sheet",
    name: "Sistema financeiro no Google Sheets",
    title: "Quanto entrou, quanto saiu e o que venceu?",
    delivered: "Um sistema financeiro dentro do Google Sheets, com filtros, contas a pagar e a receber e alertas em uma tela só.",
    tool: "Google Sheets",
    project: findProject("sistema-financeiro-google-sheets"),
    windowLabel: "Gestão financeira e gerencial",
  },
  {
    kind: "site",
    name: "Site Terra do Leste",
    title: "Quem procura o seu negócio encontra um site à altura?",
    delivered: "Um site para um criador de cães, com filhotes disponíveis, matrizes e contato direto pelo WhatsApp.",
    tool: "Site",
    message: "Olá, Denilson! Vi o site Terra do Leste no seu portfólio e quero um site para o meu negócio. Podemos conversar sobre um orçamento?",
    project: findProject("site-terra-do-leste"),
    windowLabel: "canilterradoleste.com.br",
  },
  {
    kind: "site",
    name: "Site Dani Therapies",
    title: "Seus clientes falam mais de um idioma?",
    delivered: "Um site em português, inglês, espanhol e holandês, com sessões, cursos e contato em cada idioma.",
    tool: "Site multilíngue",
    message: "Olá, Denilson! Vi o site Dani Therapies no seu portfólio e quero um site em mais de um idioma. Podemos conversar sobre um orçamento?",
    project: findProject("site-dani-therapies"),
    windowLabel: "danitherapies.com",
  },
  {
    kind: "quote",
    name: "Sistema para assistência técnica",
    title: "O sistema pronto não serve para a sua rotina?",
    delivered: "Um sistema sob medida para a operação de uma assistência técnica, com os ajustes que o cliente pediu durante o projeto.",
    tool: "Sistema sob medida",
    project: technicalSupport,
    quote: technicalSupport.review?.quote ?? "",
  },
];

// Total conferido no perfil público da 99Freelas em 23/12/2026.
export const freelasReviews = 32;

// Trecho literal de uma avaliação pública do mesmo perfil.
export const excelReview = {
  quote: "o Denilson entendeu de primeira o que precisava e concluiu super rápido",
  project: "Automatização de planilha no Excel",
  rating: 5,
} as const;

export const reachServices = [
  { id: "sistemas", label: "Sistemas", href: servicePath("sistemas") },
  { id: "dashboards", label: "Dashboards", href: servicePath("dashboards") },
  { id: "planilhas", label: "Planilhas", href: "/servicos?servico=planilhas#catalogo" },
  { id: "automacoes", label: "Automações", href: servicePath("automacoes") },
  { id: "sites", label: "Sites", href: "/servicos?servico=landing-pages#catalogo" },
  { id: "lojas", label: "Lojas virtuais", href: "/servicos?servico=sistemas#catalogo" },
  { id: "agentes-ia", label: "Agentes de IA", href: "/portfolio?interesse=agentes-ia#contato" },
] as const;

export type ReachServiceId = (typeof reachServices)[number]["id"];

// Preços e prazos espelham os pacotes publicados em src/pages/ServicesPage.tsx.
export const pricedServices: readonly { id: string; title: string; price: string; description: string; deadline?: string; href: string }[] = [
  {
    id: "planilhas",
    title: "Planilhas",
    price: "R$\u00a0200",
    description: "Financeiro, estoque, produção ou agenda, com fórmulas prontas e orientação de uso.",
    deadline: "Entrega em 1 semana",
    href: "/servicos?servico=planilhas#catalogo",
  },
  {
    id: "landing-pages",
    title: "Landing pages",
    price: "R$\u00a0300",
    description: "Uma página para apresentar sua oferta, com botão direto para o seu WhatsApp.",
    deadline: "Entrega em 48 horas",
    href: "/servicos?servico=landing-pages#catalogo",
  },
  {
    id: "sistemas",
    title: "Sistemas",
    price: "R$\u00a0600",
    description: "De um catálogo com pedidos até um painel interno para administrar a operação.",
    deadline: "Entrega em 1 semana",
    href: "/servicos?servico=sistemas#catalogo",
  },
  {
    id: "dashboards",
    title: "Dashboards",
    price: "R$\u00a0500",
    description: "Vendas, estoque ou financeiro em um painel fácil de ler, em Power BI, Looker Studio ou Excel.",
    href: "/servicos?servico=dashboards#catalogo",
  },
];

export const automationService = {
  id: "automacoes",
  title: "Automações",
  description: "E-mails, avisos e atualizações de planilha que passam a acontecer sozinhos.",
  href: servicePath("automacoes"),
} as const;

export const homeSteps = [
  { title: "Conversa", description: "Você me conta o problema pelo WhatsApp. É sem compromisso." },
  { title: "Proposta", description: "Escrevo o que será entregue, o prazo e o valor. Você só paga depois de aprovar esse escopo." },
  { title: "Desenvolvimento", description: "Você acompanha e valida durante o trabalho, não só no fim." },
  { title: "Entrega", description: "Explico como usar, entrego a documentação e dou suporte para começar." },
] as const;

export const homeFaqs = [
  {
    question: "Quanto custa?",
    answer:
      "Planilhas a partir de R$\u00a0200, landing pages a partir de R$\u00a0300, dashboards a partir de R$\u00a0500 e sistemas a partir de R$\u00a0600. Automações são sob orçamento. O valor final depende do escopo e vai na proposta, antes de você contratar.",
  },
  {
    question: "Quanto tempo leva?",
    answer:
      "Nos pacotes iniciais, planilhas e sistemas são entregues em 1 semana e landing pages em 48 horas. Projetos maiores têm o prazo definido na proposta.",
  },
  {
    question: "Dá para aproveitar minhas planilhas atuais?",
    answer:
      "Sim. Primeiro avalio as planilhas e os sistemas que você já usa. A proposta indica o que dá para reaproveitar e o que precisa ser ajustado.",
  },
  {
    question: "Você atende fora de Recife?",
    answer:
      "Sim. O projeto pode ser todo online, do levantamento à entrega, em qualquer lugar do Brasil. Na Grande Recife também faço visitas quando o projeto pede.",
  },
  {
    question: "Tem suporte depois da entrega?",
    answer:
      "Sim. Ofereço suporte contínuo, ajustes e melhorias para a solução continuar funcionando e acompanhar a sua empresa.",
  },
] as const;
