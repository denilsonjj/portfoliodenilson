import { ArrowLink } from "@/components/home/ArrowLink";
import { CashFlowScreen, LogisticsScreen, RecruitingScreen, ServiceOrdersScreen } from "@/components/home/CaseScreens";
import { Stars } from "@/components/home/Stars";
import { PortfolioQuoteLink } from "@/components/portfolio/PortfolioQuoteLink";
import { Container } from "@/components/ui/container";
import { GradientButton } from "@/components/ui/gradient-button";
import { excelReview, freelasRating, homeCases, type HomeCase } from "@/data/homeContent";
import { projectPath, type Project } from "@/data/portfolio";
import { siteContent } from "@/data/siteContent";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const { main, recruiting, logistics, finance } = homeCases;

const CaseHeading = ({ item: { title, tool }, className }: { item: HomeCase; className?: string }) => (
  <div className={className}>
    <p className="text-sm font-semibold text-cyan-200">{tool}</p>
    <h3 className="mt-2 text-balance text-2xl font-semibold leading-tight text-white md:text-3xl">{title}</h3>
  </div>
);

const CaseStory = ({ item: { project }, className }: { item: HomeCase; className?: string }) => (
  <dl className={cn("space-y-3 text-base md:space-y-4 leading-relaxed", className)}>
    <div>
      <dt className="inline font-semibold text-white md:block">O desafio<span className="md:hidden">: </span></dt>
      <dd className="inline text-slate-300 md:mt-1 md:block">{project.challenge}</dd>
    </div>
    <div>
      <dt className="inline font-semibold text-white md:block">O que entreguei<span className="md:hidden">: </span></dt>
      <dd className="inline text-slate-300 md:mt-1 md:block">{project.solution}</dd>
    </div>
  </dl>
);

const CaseQuote = ({ project, className }: { project: Project; className?: string }) =>
  project.review ? (
    <figure className={cn("border-l-2 border-cyan-300/70 pl-4", className)}>
      <blockquote className="text-base leading-relaxed text-white">“{project.review.quote}”</blockquote>
      <figcaption className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-400">
        <Stars rating={project.review.rating} /> Avaliação na 99Freelas
      </figcaption>
    </figure>
  ) : null;

const CaseLinks = ({ item: { project }, featured = false, className }: { item: HomeCase; featured?: boolean; className?: string }) => {
  const context = <span className="sr-only">, projeto {project.title}</span>;
  const quoteLabel = <span>Quero algo parecido{context}</span>;

  return (
    <div className={cn("flex flex-wrap items-center gap-x-6 gap-y-2", className)}>
      {featured ? (
        <GradientButton asChild size="large" className="w-full sm:w-auto">
          <PortfolioQuoteLink source="home_case" context={{ project }} label={quoteLabel} />
        </GradientButton>
      ) : (
        <GradientButton asChild variant="secondary" className="h-11">
          <PortfolioQuoteLink source="home_case" context={{ project }} label={quoteLabel} />
        </GradientButton>
      )}
      <ArrowLink href={projectPath(project)} onClick={() => trackEvent("case_open", { project: project.slug, source: "home_case" })}>
        <span>Ver projeto{context}</span>
      </ArrowLink>
    </div>
  );
};

export const CaseStudiesSection = () => (
  <section id="cases" className="home-cases scroll-mt-16 border-y border-white/10 py-12 md:py-24" aria-labelledby="cases-title">
    <Container>
      <span className="section-badge text-xs">50+ projetos entregues</span>
      <h2 id="cases-title" className="home-title mt-4 max-w-3xl">O que já entreguei para outras empresas</h2>

      <article className="home-rise mt-8 rounded-xl border border-cyan-200/20 bg-[#0c1522] p-4 sm:p-7 md:mt-12 lg:p-10">
        <CaseHeading item={main} />
        <div className="mt-6 grid gap-7 lg:mt-8 lg:grid-cols-[1.75fr_1fr] lg:gap-10">
          <ServiceOrdersScreen />
          <div className="flex flex-col justify-center lg:pb-6">
            {main.project.review ? (
              <figure>
                <Stars rating={main.project.review.rating} className="[&_svg]:h-5 [&_svg]:w-5" />
                <blockquote className="mt-4 text-balance font-heading text-2xl font-medium leading-snug text-white lg:text-[1.75rem]">
                  “{main.project.review.quote}”
                </blockquote>
                <figcaption className="mt-4 text-sm text-slate-400">Avaliação do cliente na 99Freelas</figcaption>
              </figure>
            ) : null}
          </div>
        </div>
        <div className="mt-7 border-t border-white/10 pt-6 lg:mt-8 lg:pt-8">
          <CaseStory item={main} className="md:grid md:grid-cols-2 md:gap-10 md:space-y-0" />
          <CaseLinks item={main} featured className="mt-6 lg:mt-8" />
        </div>
      </article>

      <article className="home-rise mt-14 grid gap-7 md:mt-24 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-14">
        <div className="contents lg:block">
          <CaseHeading item={recruiting} />
          <div className="order-last lg:mt-6">
            <CaseStory item={recruiting} />
            <CaseQuote project={recruiting.project} className="mt-6" />
            <CaseLinks item={recruiting} className="mt-6" />
          </div>
        </div>
        <RecruitingScreen />
      </article>

      <div className="mt-14 grid gap-14 md:mt-24 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <article className="home-rise flex flex-col">
          <LogisticsScreen className="order-2 mt-6 lg:order-1 lg:mt-0 lg:h-[26rem]" />
          <CaseHeading item={logistics} className="order-1 lg:order-2 lg:mt-7" />
          <CaseStory item={logistics} className="order-3 mt-5" />
          <CaseLinks item={logistics} className="order-4 mt-6" />
        </article>
        <article className="home-rise flex flex-col">
          <CashFlowScreen className="order-2 mt-6 lg:order-1 lg:mt-0 lg:h-[26rem]" />
          <CaseHeading item={finance} className="order-1 lg:order-2 lg:mt-7" />
          <CaseStory item={finance} className="order-3 mt-5" />
          <CaseQuote project={finance.project} className="order-3 mt-6" />
          <CaseLinks item={finance} className="order-4 mt-6" />
        </article>
      </div>

      <div id="avaliacoes" className="mt-16 grid scroll-mt-24 gap-8 border-t border-white/10 pt-10 md:mt-20 md:grid-cols-2 md:items-center md:gap-14 md:pt-12">
        <div>
          <h3 className="flex flex-wrap items-center gap-x-4 gap-y-2 text-2xl font-semibold text-white">
            Nota {freelasRating.averageLabel} em {freelasRating.reviews} avaliações <Stars rating={freelasRating.average} />
          </h3>
          <ArrowLink
            href={siteContent.testimonial.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2"
            onClick={() => trackEvent("reviews_click", { source: "home_cases" })}
          >
            Ler as avaliações no meu perfil
          </ArrowLink>
        </div>
        <figure>
          <blockquote className="font-heading text-2xl font-medium text-white">“{excelReview.quote}”</blockquote>
          <figcaption className="mt-2 text-sm text-slate-400">
            {excelReview.project} · Nota {excelReview.rating} de 5 na 99Freelas
          </figcaption>
        </figure>
      </div>

      <GradientButton asChild variant="secondary" size="large" className="mt-10 w-full sm:w-auto">
        <a href="/portfolio" onClick={() => trackEvent("portfolio_click", { source: "home_cases" })}>Ver todos os projetos</a>
      </GradientButton>
    </Container>
  </section>
);
