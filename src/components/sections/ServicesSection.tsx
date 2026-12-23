import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { pricedServices, quotedServices } from "@/data/homeContent";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const cellClass =
  "group relative flex flex-col bg-[#080d15] p-5 transition-colors duration-200 hover:bg-[#0e1827] focus-visible:z-10 focus-visible:outline-offset-[-2px] sm:p-7";

const CellArrow = () => (
  <ArrowRight size={20} aria-hidden="true" className="shrink-0 text-cyan-200 transition-transform duration-200 group-hover:translate-x-1" />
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
        <ul className="grid gap-px lg:grid-cols-3">
          {pricedServices.map(({ id, title, price, description, deadline, href }) => (
            <li key={id} className="grid">
              <a href={href} className={cellClass} onClick={() => trackService(id)}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 lg:block">
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                  <span className="ml-auto block text-slate-300 lg:mt-7">
                    <span className="text-sm">desde </span>
                    <span className="whitespace-nowrap font-heading text-[1.75rem] font-semibold tracking-tight text-cyan-200 lg:text-5xl">{price}</span>
                  </span>
                </div>
                <span className="mt-2 block text-base leading-relaxed text-slate-300 lg:mt-5">{description}</span>
                <span className="mt-2 flex items-center justify-between gap-3 text-sm text-slate-400 lg:mt-auto lg:pt-6">{deadline} <CellArrow /></span>
              </a>
            </li>
          ))}
        </ul>
        <ul className="mt-px grid gap-px lg:grid-cols-2">
          {quotedServices.map(({ id, title, description, href }) => (
            <li key={id} className="grid">
              <a href={href} className={cn(cellClass, "justify-center")} onClick={() => trackService(id)}>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="text-xl font-semibold text-white">{title}</h3>
                    <span className="text-sm font-semibold text-cyan-200">Sob orçamento</span>
                  </div>
                  <CellArrow />
                </div>
                <span className="mt-2 block max-w-lg text-base leading-relaxed text-slate-300">{description}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  </section>
);
