import { Container } from "@/components/ui/container";
import { homeSteps } from "@/data/homeContent";

export const ProcessSection = () => (
  <section id="metodologia" className="home-cases scroll-mt-16 border-y border-white/10 py-12 md:py-20" aria-labelledby="process-title">
    <Container>
      <h2 id="process-title" className="home-title max-w-3xl">Você só paga depois de aprovar o escopo</h2>
      <ol className="mt-8 grid md:mt-12 md:grid-cols-4 md:gap-8">
        {homeSteps.map(({ title, description }, index) => (
          <li key={title} className="home-step relative pb-7 pl-12 last:pb-0 md:pb-0 md:pl-0 md:pt-14">
            <span className="absolute left-0 top-0 z-10 grid h-8 w-8 place-items-center rounded-full border border-cyan-200/50 bg-[#0c1522] font-heading text-sm font-semibold text-cyan-200" aria-hidden="true">
              {index + 1}
            </span>
            <h3 className="pt-0.5 text-lg font-semibold text-white md:pt-0">{title}</h3>
            <p className="mt-1.5 text-base leading-relaxed text-slate-300">{description}</p>
          </li>
        ))}
      </ol>
    </Container>
  </section>
);
