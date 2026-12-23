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

// Títulos na linguagem do cliente. O texto descreve só o que está em portfolio.ts ou aparece na tela real.
export const homeCases = {
  logistics: {
    project: findProject("dashboards-revenda-ambev"),
    title: "A logística de uma revenda Ambev em um só painel",
    tool: "Dashboard",
    text: ["Painel com os indicadores que a equipe da revenda usa para acompanhar a operação logística."],
  },
  finance: {
    project: findProject("financeiro-escritorio-advocacia"),
    title: "Quanto sobrou no mês do escritório de advocacia?",
    tool: "Ferramenta de gestão",
    text: [
      "Honorário parcelado, custas adiantadas e despesa fixa se misturam. Fica difícil saber o que cada mês realmente deixou.",
      "Para um escritório, desenvolvi uma ferramenta de gestão financeira feita para a rotina dele.",
    ],
  },
};

export type HomeCase = (typeof homeCases)[keyof typeof homeCases];

type ProjectImage = { src: string; width: number; height: number; alt: string };

export type CarouselProject = {
  name: string;
  title: string;
  delivered: string;
  tool: string;
  project?: Project;
  message?: string;
  liveUrl?: string;
} & (
  | { kind: "crop" | "whole"; image: ProjectImage & { windowLabel: string } }
  | { kind: "site"; image: ProjectImage & { windowLabel: string }; phone: ProjectImage }
  | { kind: "quote"; quote: string }
);

const technicalSupport = findProject("sistema-assistencia-tecnica");

export const carouselProjects: readonly CarouselProject[] = [
  {
    kind: "crop",
    name: "Planner de RH",
    title: "Em que etapa cada vaga parou?",
    delivered: "Um planner que mostra as vagas por etapa, avisa o que passou do prazo e salva tudo na planilha do RH.",
    tool: "Google Sheets e Apps Script",
    project: findProject("planner-rh-apps-script"),
    image: {
      src: "/images/projetos/planner-rh.webp",
      width: 1024,
      height: 452,
      alt: "Planner de RH com vagas separadas por etapa e avisos de prazo. Os nomes e números de requisição estão borrados.",
      windowLabel: "Planner por status",
    },
  },
  {
    kind: "whole",
    name: "Sistema financeiro no Google Sheets",
    title: "Quanto entrou, quanto saiu e o que venceu?",
    delivered: "Um sistema financeiro dentro do Google Sheets, com filtros, contas a pagar e a receber e alertas em uma tela só.",
    tool: "Google Sheets",
    project: findProject("sistema-financeiro-google-sheets"),
    image: {
      src: "/images/projetos/gestao-financeira.webp",
      width: 641,
      height: 428,
      alt: "Painel financeiro no Google Sheets com filtros, valores recebidos e pagos, indicadores de venda e alertas. Os valores do cliente estão borrados.",
      windowLabel: "Gestão financeira e gerencial",
    },
  },
  {
    kind: "site",
    name: "Site Terra do Leste",
    title: "Quem procura o seu negócio encontra um site à altura?",
    delivered: "Um site para um criador de cães, com filhotes disponíveis, matrizes e contato direto pelo WhatsApp.",
    tool: "Site",
    message: "Olá, Denilson! Vi o site Terra do Leste no seu portfólio e quero um site para o meu negócio. Podemos conversar sobre um orçamento?",
    liveUrl: "https://canilterradoleste.com.br",
    image: {
      src: "/images/projetos/terra-do-leste.webp",
      width: 1200,
      height: 750,
      alt: "Página inicial do site Terra do Leste Kennel, com foto de dois filhotes de golden retriever.",
      windowLabel: "canilterradoleste.com.br",
    },
    phone: { src: "/images/projetos/terra-do-leste-celular.webp", width: 390, height: 844, alt: "O mesmo site aberto no celular." },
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
