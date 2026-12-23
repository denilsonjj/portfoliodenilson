const configuredOrigin = (import.meta.env.VITE_SITE_URL ?? "").trim();
const siteUrl = (configuredOrigin || "https://denilsonjr.com.br").replace(/\/+$/, "");
const serviceCities = ["Recife", "Olinda", "Paulista", "Abreu e Lima", "Igarassu"] as const;
const serviceCitiesLabel = `${serviceCities.slice(0, -1).join(", ")} e ${serviceCities[serviceCities.length - 1]}`;
const inPersonServiceLine = `Atendimento presencial em ${serviceCitiesLabel}.`;
const remoteServiceLine = "Atendimento remoto em todo o Brasil.";

export const siteContent = {
  seo: {
    title: "Denilson Junior | Sistemas, Dashboards e Automação",
    description:
      "Sistemas, dashboards, planilhas e automações sob medida para pequenas empresas, em Recife e em todo o Brasil. Veja projetos, preços iniciais e fale pelo WhatsApp.",
    siteUrl,
    ogImagePath: "/og-denilson.jpg",
    instagram: "https://www.instagram.com/dsolucoes/",
    localServiceLine: "Atendimento remoto em todo o Brasil e visitas na Região Metropolitana do Recife.",
    inPersonServiceLine,
    remoteServiceLine,
    serviceDescription:
      "Criação de sites e lojas virtuais, desenvolvimento de sistemas, dashboards e automação para empresas na Grande Recife.",
    serviceCities,
  },
  brand: {
    name: "Denilson Junior",
    descriptor: "Sistemas, Dados e Automação",
  },
  proof: {
    items: [
      { value: 50, prefix: "", suffix: "+", decimals: 0, label: "Projetos entregues", useGrouping: true, animate: true },
      { value: 30, prefix: "", suffix: "+", decimals: 0, label: "Avaliações Positivas e Públicas", useGrouping: true, animate: true },
    ],
  },
  cases: {
    items: [
      {
        title: "Aplicação React + Supabase",
        challenge: "Transformar um protótipo em um produto estável, com dados organizados e estrutura pronta para evoluir.",
        solution: "Migração do fluxo para React e Supabase, com organização das telas, dados e regras do produto.",
        result: "Base funcional e escalável, pronta para uso real e novas funcionalidades.",
      },
      {
        title: "Etiquetas médicas em Python",
        challenge: "Substituir um processo manual e disperso de cadastro e geração de etiquetas.",
        solution: "Sistema em Python para cadastrar, atualizar e emitir etiquetas com um fluxo simples e padronizado.",
        result: "Mais consistência operacional e controle do ciclo de etiquetagem.",
      },
      {
        title: "Dashboard para supermercados",
        challenge: "Consolidar indicadores que estavam espalhados em diferentes planilhas.",
        solution: "Painel em Excel com leitura rápida, comparação de resultados e visão dos indicadores principais.",
        result: "Informações mais claras para apoiar decisões comerciais no dia a dia.",
      },
    ],
  },
  methodology: {
    id: "metodologia",
    badge: "COMO O PROJETO FUNCIONA",
    title: "Um processo claro do início à entrega.",
    description:
      "Cada etapa é conduzida com comunicação simples, validação e foco no problema que sua empresa precisa resolver.",
    steps: [
      {
        title: "Entendimento",
        description: "Entendimento da rotina, das dificuldades e do resultado que você deseja alcançar.",
      },
      {
        title: "Planejamento",
        description: "Definição da solução, das ferramentas, do prazo e das prioridades do projeto.",
      },
      {
        title: "Execução",
        description: "Desenvolvimento da solução com acompanhamento e validações durante o trabalho.",
      },
      {
        title: "Ajustes",
        description: "Melhorias de velocidade, facilidade de uso e funcionamento antes da entrega.",
      },
      {
        title: "Entrega",
        description: "Orientação de uso, documentação e suporte para começar com segurança.",
      },
    ],
  },
  testimonial: {
    profileUrl: "https://www.99freelas.com.br/user/denilson.junior",
  },
  faq: {
    items: [
      {
        question: "Existe suporte após a entrega?",
        answer:
          "Sim. Oferecemos suporte contínuo, ajustes evolutivos e monitoramento para garantir estabilidade e evolução da operação.",
      },
    ],
  },
  contact: {
    channels: {
      email: "juniordenilson363@gmail.com",
      phone: "+55 81 97331-9128",
      whatsapp:
        "https://wa.me/5581973319128?text=Olá! Quero conversar sobre um serviço ou projeto.",
      instagram: "https://www.instagram.com/dsolucoes/",
    },
  },
  footer: {
    note: "Soluções em dados, automação e sistemas para empresas que precisam de mais organização e produtividade.",
    links: [
      { label: "Privacidade", href: "/privacidade" },
      { label: "Termos", href: "/termos" },
      { label: "Cookies", href: "/cookies" },
      { label: "Instagram", href: "https://www.instagram.com/dsolucoes/" },
    ],
  },
} as const;

export type SiteContent = typeof siteContent;

