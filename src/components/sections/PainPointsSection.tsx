import { ProblemShowcase } from "@/components/motion/ProblemShowcase";
import { Container } from "@/components/ui/container";

export const PainPointsSection = () => (
  <section id="dores" className="scroll-mt-16 border-t border-white/10 py-12 md:py-24" aria-labelledby="pain-title">
    <Container>
      <h2 id="pain-title" className="home-title mb-6 max-w-4xl md:mb-10">Isso acontece na sua empresa?</h2>
      <ProblemShowcase />
    </Container>
  </section>
);
