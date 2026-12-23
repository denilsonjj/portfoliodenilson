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

export const pains = [
  {
    situation: "O estoque da planilha nunca bate com o da loja.",
    answer: "Um controle só, com lançamentos padronizados e conferência na hora de preencher.",
    link: { label: "Planilhas de controle", href: "/servicos?servico=planilhas#catalogo", service: "planilhas" },
  },
  {
    situation: "Só descubro como foi o mês depois que ele acabou.",
    answer: "Um painel com os números que você escolher, para consultar durante o mês.",
    link: { label: "Painéis e dashboards", href: servicePath("dashboards"), service: "dashboards" },
  },
  {
    situation: "Perco horas copiando dados de um lugar para outro.",
    answer: "Uma automação que faz a parte repetitiva e deixa para você só a conferência.",
    link: { label: "Automações", href: servicePath("automacoes"), service: "automacoes" },
  },
  {
    situation: "Cada pessoa da equipe anota os pedidos de um jeito.",
    answer: "Um sistema com cadastro, etapas e permissões do jeito que a sua empresa trabalha.",
    link: { label: "Sistemas sob medida", href: servicePath("sistemas"), service: "sistemas" },
  },
] as const;

// Títulos na linguagem do cliente. Desafio, entrega e avaliação vêm sempre de portfolio.ts.
export const homeCases = {
  main: {
    project: findProject("sistema-assistencia-tecnica"),
    title: "Um sistema feito para a rotina de uma assistência técnica",
    tool: "Sistema sob medida",
  },
  recruiting: {
    project: findProject("dashboards-looker-studio"),
    title: "Da triagem à contratação, com os prazos à vista",
    tool: "Looker Studio",
  },
  logistics: {
    project: findProject("dashboards-revenda-ambev"),
    title: "A logística de uma revenda Ambev em um só painel",
    tool: "Dashboard",
  },
  finance: {
    project: findProject("financeiro-escritorio-advocacia"),
    title: "As finanças de um escritório de advocacia, organizadas",
    tool: "Ferramenta de gestão",
  },
};

export type HomeCase = (typeof homeCases)[keyof typeof homeCases];

// Conferido no perfil público da 99Freelas em 23/12/2026. Atualizar quando a nota mudar.
export const freelasRating = { average: 4.87, averageLabel: "4,87", reviews: 32 } as const;

// Trecho literal de uma avaliação pública do mesmo perfil.
export const excelReview = {
  quote: "o Denilson entendeu de primeira o que precisava e concluiu super rápido",
  project: "Automatização de planilha no Excel",
  rating: 5,
} as const;

// Preços e prazos espelham os pacotes publicados em src/pages/ServicesPage.tsx.
export const pricedServices = [
  {
    id: "planilhas",
    title: "Planilhas",
    price: "R$\u00a0200",
    description: "Financeiro, estoque, produção ou agenda, com fórmulas prontas e orientação de uso.",
    deadline: "Pacotes de 2 a 15 dias",
    href: "/servicos?servico=planilhas#catalogo",
  },
  {
    id: "landing-pages",
    title: "Landing pages",
    price: "R$\u00a0399",
    description: "Uma página para apresentar sua oferta, com botão direto para o seu WhatsApp.",
    deadline: "Pacotes de 1 a 14 dias",
    href: "/servicos?servico=landing-pages#catalogo",
  },
  {
    id: "sistemas",
    title: "Sistemas",
    price: "R$\u00a0900",
    description: "De um catálogo com pedidos até um painel interno para administrar a operação.",
    deadline: "Pacotes a partir de 7 dias",
    href: "/servicos?servico=sistemas#catalogo",
  },
] as const;

export const quotedServices = [
  {
    id: "dashboards",
    title: "Dashboards",
    description: "Vendas, estoque ou financeiro em um painel fácil de ler, em Power BI, Looker Studio ou Excel.",
    href: servicePath("dashboards"),
  },
  {
    id: "automacoes",
    title: "Automações",
    description: "E-mails, avisos e atualizações de planilha que passam a acontecer sozinhos.",
    href: servicePath("automacoes"),
  },
] as const;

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
      "Planilhas começam em R$\u00a0200, landing pages em R$\u00a0399 e sistemas em R$\u00a0900. Dashboards e automações são sob orçamento. O valor final depende do escopo e vai na proposta, antes de você contratar.",
  },
  {
    question: "Quanto tempo leva?",
    answer:
      "Depende do que você precisa. Nos pacotes, uma planilha de controle fica pronta em 2 a 4 dias, uma landing page essencial em 1 a 3 dias e um sistema inicial em 7 a 15 dias. Projetos com regras próprias têm o prazo definido na proposta.",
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
