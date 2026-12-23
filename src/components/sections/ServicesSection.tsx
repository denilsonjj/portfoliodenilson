import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { automationService, pricedServices } from "@/data/homeContent";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const cellClass =
  "group relative flex flex-col bg-[#080d15] p-5 transition-colors duration-300 hover:bg-[#0e1827] focus-visible:z-10 focus-visible:outline-offset-[-2px] sm:p-7";

const CellArrow = () => (
  <ArrowRight size={20} aria-hidden="true" className="shrink-0 text-cyan-200 transition-transform duration-300 group-hover:translate-x-1" />
);

const trackService = (service: string) => trackEvent("service_open", { service, source: "home_services" });

export const ServicesSection = () => (
  <section id="solucoes" className="scroll-mt-16 py-12 md:py-24" aria-labelledby="services-title">
    <Container>
      <div className="grid gap-3 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-12">
        <h2 id="services-title" className="home-title">Serviços e preços</h2>
        <p className="text-base leading-relaxed text-slate-300">
          Estes são os valores iniciais. Confirmo o escopo e o preço final com você antes da contratação.
        </p>
      </div>

      <div className="home-rise mt-8 overflow-hidden rounded-xl border border-white/[0.12] bg-white/[0.12] md:mt-12">
        <ul className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          {pricedServices.map(({ id, title, price, description, deadline, href }) => (
            <li key={id} className="grid">
              <a href={href} className={cellClass} onClick={() => trackService(id)}>
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <span className="mt-1 flex items-baseline gap-2 text-sm text-slate-300 sm:mt-6 sm:block">
                  a partir de
                  <span className="block whitespace-nowrap font-heading text-[1.75rem] font-semibold leading-tight tracking-tight text-cyan-200 sm:text-[2.6rem]">{price}</span>
                </span>
                <span className="mt-2 block text-base leading-relaxed text-slate-300 sm:mt-4">{description}</span>
                <span className="mt-3 flex items-center justify-between gap-3 text-sm font-semibold text-slate-200 sm:mt-auto sm:pt-6">{deadline ?? "Ver pacotes"} <CellArrow /></span>
              </a>
            </li>
          ))}
        </ul>
        <a href={automationService.href} className={cn(cellClass, "mt-px")} onClick={() => trackService(automationService.id)}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="text-xl font-semibold text-white">{automationService.title}</h3>
              <span className="text-base font-semibold text-cyan-200">Sob orçamento</span>
            </div>
            <CellArrow />
          </div>
          <span className="mt-2 block text-base leading-relaxed text-slate-300">{automationService.description}</span>
        </a>
      </div>
    </Container>
  </section>
);
