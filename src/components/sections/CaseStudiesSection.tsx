import { ArrowLink } from "@/components/home/ArrowLink";
import { ProjectCarousel } from "@/components/home/ProjectCarousel";
import { Stars } from "@/components/home/Stars";
import { Container } from "@/components/ui/container";
import { GradientButton } from "@/components/ui/gradient-button";
import { excelReview, freelasReviews } from "@/data/homeContent";
import { siteContent } from "@/data/siteContent";
import { trackEvent } from "@/lib/analytics";

export const CaseStudiesSection = () => (
  <section id="cases" className="home-cases scroll-mt-16 border-y border-white/10 py-12 md:py-20" aria-labelledby="cases-title">
    <Container>
      <span className="section-badge text-xs">50+ projetos entregues</span>
      <h2 id="cases-title" className="home-title mb-6 mt-4 max-w-3xl md:mb-10">O que já entreguei para outras empresas</h2>

      <ProjectCarousel />

      <div id="avaliacoes" className="mt-10 grid scroll-mt-24 gap-6 border-t border-white/10 pt-8 md:mt-12 md:pt-10 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-14">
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
