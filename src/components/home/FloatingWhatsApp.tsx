import { useEffect, useState } from "react";
import { WhatsAppGlyph } from "@/components/home/WhatsAppGlyph";
import { PortfolioQuoteLink } from "@/components/portfolio/PortfolioQuoteLink";

/** Aparece depois que o botão do topo sai da tela e some quando a seção de contato chega. */
export const FloatingWhatsApp = () => {
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById("hero-cta");
    const contact = document.getElementById("contato");
    if (!heroCta || !contact) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (target === heroCta) setPastHero(!isIntersecting && boundingClientRect.top < 0);
        else setAtContact(isIntersecting || boundingClientRect.top < 0);
      }
    });
    observer.observe(heroCta);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-floating" data-visible={(pastHero && !atContact) || undefined}>
      <PortfolioQuoteLink
        source="home_floating"
        ariaLabel="Chamar no WhatsApp"
        icon={<WhatsAppGlyph size={28} />}
        label={<span className="home-floating-label">Chamar no WhatsApp</span>}
        className="relative grid h-14 w-14 place-items-center rounded-full border border-cyan-100/40 bg-cyan-300 text-slate-950 shadow-[0_10px_30px_-6px_rgba(0,0,0,0.8)] transition-colors duration-300 hover:bg-cyan-200"
      />
    </div>
  );
};
