import { HeroMotion } from "@/components/motion/HeroMotion";
import { ArrowLink } from "@/components/home/ArrowLink";
import { Stars } from "@/components/home/Stars";
import { PortfolioQuoteLink } from "@/components/portfolio/PortfolioQuoteLink";
import { Container } from "@/components/ui/container";
import { GradientButton } from "@/components/ui/gradient-button";
import { freelasRating } from "@/data/homeContent";
import { siteContent } from "@/data/siteContent";
import { trackEvent } from "@/lib/analytics";

export const HeroSection = () => (
  <section id="inicio" className="home-hero relative pb-6 pt-20 sm:pb-14 sm:pt-24 lg:pb-20 lg:pt-32" aria-labelledby="hero-title">
    <Container className="relative">
      <div className="grid items-center gap-9 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
        <div className="max-w-2xl">
          <p className="section-badge text-xs">Recife e todo o Brasil</p>
          <h1 id="hero-title" className="mt-4 text-[clamp(1.75rem,8.9vw,2.4rem)] font-semibold leading-[1.06] text-white sm:text-5xl lg:mt-6 lg:text-[2.85rem] xl:text-[3.45rem]">
            Menos planilha solta.
            <span className="accent-text mt-1 block text-balance italic">Mais controle da sua empresa.</span>
          </h1>
          <p className="mt-4 max-w-xl text-balance text-base leading-relaxed text-slate-300 sm:text-lg lg:mt-6">
            Crio sistemas, painéis e automações sob medida para pequenas empresas.
          </p>

          <div className="mt-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6 lg:mt-8">
            <GradientButton asChild size="large" className="h-[3.25rem] text-base font-bold">
              <PortfolioQuoteLink source="home_hero" label="Chamar no WhatsApp" />
            </GradientButton>
            <ArrowLink href="#cases" className="justify-center px-2" onClick={() => trackEvent("portfolio_click", { source: "home_hero" })}>
              Ver projetos
            </ArrowLink>
          </div>

          <div className="mt-3 border-t border-white/10 pt-4 text-sm text-slate-300 sm:mt-8 sm:pt-5">
            <p className="flex flex-wrap items-center gap-x-3">
              <Stars rating={freelasRating.average} />
              <a
                href={siteContent.testimonial.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline decoration-white/30 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-cyan-200"
                onClick={() => trackEvent("reviews_click", { source: "home_hero" })}
              >
                <span><strong className="font-semibold text-white">{freelasRating.averageLabel} em {freelasRating.reviews} avaliações</strong> na 99Freelas</span>
              </a>
            </p>
            <p className="flex flex-wrap gap-x-5 gap-y-1">
              <span><strong className="font-semibold text-white">50+ projetos</strong> entregues</span>
              <span>Resposta em até 24h úteis</span>
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[38.75rem] lg:max-w-none">
          <HeroMotion />
        </div>
      </div>
    </Container>
  </section>
);
