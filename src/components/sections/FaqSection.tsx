import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { PortfolioQuoteLink } from "@/components/portfolio/PortfolioQuoteLink";
import { Container } from "@/components/ui/container";
import { homeFaqs } from "@/data/homeContent";

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-16 py-12 md:py-24" aria-labelledby="faq-title">
      <Container className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 id="faq-title" className="home-title">Dúvidas comuns</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300 lg:mt-5">Não achou a sua? Pergunte direto para mim.</p>
          <PortfolioQuoteLink
            source="home_faq"
            label="Perguntar no WhatsApp"
            message="Olá, Denilson! Vi seu site e tenho uma dúvida."
            className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan-200 underline-offset-4 transition-colors duration-300 hover:text-white hover:underline"
          />
        </div>
        <div className="border-b border-white/10">
          {homeFaqs.map(({ question, answer }, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={question} className="home-faq border-t border-white/10" data-open={isOpen || undefined}>
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left font-body text-lg font-semibold tracking-normal text-white transition-colors duration-300 hover:text-cyan-200"
                  >
                    {question}
                    <ChevronDown size={20} aria-hidden="true" className="home-faq-arrow shrink-0 text-cyan-200" />
                  </button>
                </h3>
                <div id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} className="home-faq-panel">
                  <div>
                    <p className="max-w-[65ch] pb-6 text-base leading-relaxed text-slate-300">{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
