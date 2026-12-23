import { useRef, type CSSProperties } from "react";
import { Container } from "@/components/ui/container";
import { homeSteps } from "@/data/homeContent";
import { useInView } from "@/hooks/useInView";

export const ProcessSection = () => {
  const list = useRef<HTMLOListElement>(null);
  const inView = useInView(list);

  return (
    <section id="metodologia" className="home-cases scroll-mt-16 border-y border-white/10 py-12 md:py-20" aria-labelledby="process-title">
      <Container>
        <h2 id="process-title" className="home-title max-w-3xl">Você só paga depois de aprovar o escopo</h2>
        <ol ref={list} className="home-steps mt-8 grid md:mt-12 md:grid-cols-4 md:gap-8" data-running={inView || undefined}>
          {homeSteps.map(({ title, description }, index) => (
            <li key={title} className="home-step relative pb-7 pl-12 last:pb-0 md:pb-0 md:pl-0 md:pt-14" style={{ "--step": index } as CSSProperties}>
              {index < homeSteps.length - 1 ? (
                <span className="home-step-path" aria-hidden="true">
                  <span className="home-step-light" /><span className="home-step-light" /><span className="home-step-light" />
                </span>
              ) : null}
              <span className="home-step-number" aria-hidden="true">
                {index + 1}
                <span>{index + 1}</span>
              </span>
              <h3 className="pt-0.5 text-lg font-semibold text-white md:pt-0">{title}</h3>
              <p className="mt-1.5 text-base leading-relaxed text-slate-300">{description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
};
