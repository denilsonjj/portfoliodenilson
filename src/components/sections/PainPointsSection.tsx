import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { pains } from "@/data/homeContent";
import { trackEvent } from "@/lib/analytics";

export const PainPointsSection = () => (
  <section id="dores" className="scroll-mt-16 border-t border-white/10 py-12 md:py-24" aria-labelledby="pain-title">
    <Container>
      <h2 id="pain-title" className="home-title max-w-4xl">Isso acontece na sua empresa?</h2>
      <ul className="mt-6 border-b border-white/10 md:mt-10">
        {pains.map(({ situation, answer, link }) => (
          <li key={situation} className="border-t border-white/10">
            <a
              href={link.href}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-1.5 py-5 transition-colors duration-200 hover:bg-white/[0.03] md:gap-x-12 md:py-6 lg:grid-cols-[1.1fr_1fr_13rem]"
              onClick={() => trackEvent("service_open", { service: link.service, source: "home_pain" })}
            >
              <h3 className="text-xl font-medium leading-snug text-white md:text-2xl">{situation}</h3>
              <p className="col-start-1 text-base leading-relaxed text-slate-300 lg:col-start-auto">{answer}</p>
              <span className="col-start-2 row-span-2 row-start-1 flex items-center justify-between gap-3 text-sm font-semibold text-cyan-200 lg:col-start-3 lg:row-span-1">
                <span className="hidden sm:inline">{link.label}</span>
                <ArrowRight size={20} aria-hidden="true" className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);
