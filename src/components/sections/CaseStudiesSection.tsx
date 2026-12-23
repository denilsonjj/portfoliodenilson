import { ArrowLink } from "@/components/home/ArrowLink";
import { CashFlowScreen, LogisticsScreen } from "@/components/home/CaseScreens";
import { ProjectCarousel } from "@/components/home/ProjectCarousel";
import { Stars } from "@/components/home/Stars";
import { PortfolioQuoteLink } from "@/components/portfolio/PortfolioQuoteLink";
import { Container } from "@/components/ui/container";
import { GradientButton } from "@/components/ui/gradient-button";
import { excelReview, freelasReviews, homeCases, type HomeCase } from "@/data/homeContent";
import { projectPath } from "@/data/portfolio";
import { siteContent } from "@/data/siteContent";
import { trackEvent } from "@/lib/analytics";

const { logistics, finance } = homeCases;

const CaseHeading = ({ item: { title, tool }, className }: { item: HomeCase; className?: string }) => (
  <div className={className}>
    <p className="text-sm font-semibold text-cyan-200">{tool}</p>
    <h3 className="mt-2 text-balance text-2xl font-semibold leading-tight text-white md:text-3xl">{title}</h3>
  </div>
);

const CaseText = ({ item: { text } }: { item: HomeCase }) => (
  <div className="order-3 mt-4 space-y-3 text-base leading-relaxed text-slate-300">
    {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
  </div>
);

const CaseLinks = ({ item: { project } }: { item: HomeCase }) => {
  const context = <span className="sr-only">, projeto {project.title}</span>;

  return (
    <div className="order-5 mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
      <GradientButton asChild variant="secondary" className="h-11">
        <PortfolioQuoteLink source="home_case" context={{ project }} label={<span>Quero algo parecido{context}</span>} />
      </GradientButton>
      <ArrowLink href={projectPath(project)} onClick={() => trackEvent("case_open", { project: project.slug, source: "home_case" })}>
        <span>Ver projeto{context}</span>
      </ArrowLink>
    </div>
  );
};

export const CaseStudiesSection = () => (
  <section id="cases" className="home-cases scroll-mt-16 border-y border-white/10 py-12 md:py-20" aria-labelledby="cases-title">
    <Container>
      <span className="section-badge text-xs">50+ projetos entregues</span>
      <h2 id="cases-title" className="home-title mb-6 mt-4 max-w-3xl md:mb-10">O que já entreguei para outras empresas</h2>

      <ProjectCarousel />

      <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <article className="home-rise flex flex-col">
          <LogisticsScreen className="order-2 mt-5 lg:order-1 lg:mt-0 lg:h-[24.5rem]" />
          <CaseHeading item={logistics} className="order-1 lg:order-2 lg:mt-6" />
          <CaseText item={logistics} />
          <CaseLinks item={logistics} />
        </article>
        <article className="home-rise flex flex-col">
          <CashFlowScreen className="order-2 mt-5 lg:order-1 lg:mt-0 lg:h-[24.5rem]" />
          <CaseHeading item={finance} className="order-1 lg:order-2 lg:mt-6" />
          <CaseText item={finance} />
          <figure className="order-4 mt-4 border-l-2 border-cyan-300/70 pl-4">
            <blockquote className="text-base leading-relaxed text-white">“{finance.project.review?.quote}”</blockquote>
            <figcaption className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-400">
              <Stars label="Nota 5 de 5" /> Avaliação na 99Freelas
            </figcaption>
          </figure>
          <CaseLinks item={finance} />
        </article>
      </div>
      <p className="mt-8 text-sm text-slate-400">Telas ilustrativas. Os dados dos clientes ficam em sigilo.</p>

      <div id="avaliacoes" className="mt-8 grid scroll-mt-24 gap-6 border-t border-white/10 pt-8 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-14">
        <div>
          <Stars className="[&_svg]:h-5 [&_svg]:w-5" />
          <h3 className="mt-1.5 text-xl font-semibold text-white">{freelasReviews} avaliações na 99Freelas</h3>
          <ArrowLink
            href={siteContent.testimonial.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("reviews_click", { source: "home_cases" })}
          >
            Ler no meu perfil
          </ArrowLink>
        </div>
        <figure>
          <blockquote className="text-balance font-heading text-xl font-medium leading-snug text-white">“{excelReview.quote}”</blockquote>
          <figcaption className="mt-2 text-sm text-slate-400">{excelReview.project}, nota {excelReview.rating} de 5</figcaption>
        </figure>
        <GradientButton asChild variant="secondary" size="large">
          <a href="/portfolio" onClick={() => trackEvent("portfolio_click", { source: "home_cases" })}>Ver todos os projetos</a>
        </GradientButton>
      </div>
    </Container>
  </section>
);
