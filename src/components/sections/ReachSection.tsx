import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { ServiceGlobe } from "@/components/home/ServiceGlobe";
import { Container } from "@/components/ui/container";
import { reachServices, type ReachServiceId } from "@/data/homeContent";
import { trackEvent } from "@/lib/analytics";

export const ReachSection = () => {
  const [active, setActive] = useState<ReachServiceId>();

  return (
    <section id="alcance" className="home-reach relative overflow-hidden py-12 md:py-20" aria-labelledby="reach-title">
      <Container className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
        <div className="lg:order-2">
          <h2 id="reach-title" className="home-title">De Recife para onde a sua empresa estiver</h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            Faço visitas na Grande Recife e conduzo projetos online em todo o Brasil, da primeira conversa à entrega.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 border-t border-white/10 lg:mt-8">
            {reachServices.map(({ id, label, href }) => (
              <li key={id} className="border-b border-white/10 last:odd:col-span-2">
                <a
                  href={href}
                  className="group flex min-h-12 items-center justify-between gap-2 text-base font-semibold text-slate-100 transition-colors duration-300 hover:text-cyan-200"
                  onPointerEnter={() => setActive(id)}
                  onPointerLeave={() => setActive(undefined)}
                  onFocus={() => setActive(id)}
                  onBlur={() => setActive(undefined)}
                  onClick={() => trackEvent("service_open", { service: id, source: "home_globe" })}
                >
                  {label}
                  <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-cyan-200 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ServiceGlobe active={active} />
      </Container>
    </section>
  );
};
