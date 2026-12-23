import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PortfolioQuoteLink } from "@/components/portfolio/PortfolioQuoteLink";
import { Container } from "@/components/ui/container";
import { GradientButton } from "@/components/ui/gradient-button";
import { homeNav } from "@/data/homeContent";
import { siteContent } from "@/data/siteContent";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useSectionSpy } from "@/hooks/useSectionSpy";
import { cn } from "@/lib/utils";

const sectionIds = ["inicio", "dores", "cases", "solucoes", "metodologia", "faq", "contato"];

export const NavbarSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const activeSection = useSectionSpy(sectionIds);
  const pastHero = activeSection !== "inicio";

  useBodyScrollLock(isOpen);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      menuButton.current?.focus();
    };
    const onResize = () => desktop.matches && setIsOpen(false);
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [isOpen]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200", isScrolled || isOpen ? "border-white/10 bg-[#070b12]" : "border-transparent")}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-sm focus:bg-[#0a121f] focus:px-3 focus:py-2 focus:text-sm"
      >
        Pular para o conteúdo
      </a>

      <Container>
        <nav className="flex h-16 items-center justify-between gap-3 lg:h-20" aria-label="Navegação principal">
          <a href="#inicio" className="flex min-h-11 min-w-0 flex-col justify-center" onClick={() => setIsOpen(false)}>
            <span className="whitespace-nowrap font-heading text-base font-semibold leading-tight text-white min-[360px]:text-lg lg:text-[1.35rem]">{siteContent.brand.name}</span>
            <span className="hidden text-xs text-slate-400 sm:block">{siteContent.brand.descriptor}</span>
          </a>

          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {homeNav.map(({ id, label, href }) => (
              <li key={id}>
                <a
                  href={href}
                  className={cn(
                    "inline-flex min-h-11 items-center border-b border-transparent text-sm text-slate-300 transition-colors duration-200 hover:text-cyan-200",
                    activeSection === id && "border-cyan-200 text-cyan-200",
                  )}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {/* No topo o destaque é do botão principal. Depois dele, este assume a cor cheia. */}
            <GradientButton
              asChild
              variant={pastHero ? "primary" : "secondary"}
              className={cn("h-11 px-3 duration-200 min-[360px]:px-3.5 sm:px-5 max-[359px]:[&_svg]:hidden", !pastHero && "border-cyan-200/40 text-cyan-100")}
            >
              <PortfolioQuoteLink
                source="home_header"
                compact
                ariaLabel="Chamar no WhatsApp"
                label={<span><span className="hidden sm:inline">Chamar no </span>WhatsApp</span>}
              />
            </GradientButton>
            <button
              type="button"
              ref={menuButton}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[0.38rem] border border-slate-600/55 bg-[#0e1624] text-slate-100 lg:hidden"
              onClick={() => setIsOpen((open) => !open)}
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isOpen}
              aria-controls="home-menu"
            >
              {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </Container>

      {isOpen ? (
        <div id="home-menu" className="home-menu border-t border-white/10 lg:hidden">
          <Container className="py-2">
            <ul className="divide-y divide-white/10">
              {homeNav.map(({ id, label, href }) => (
                <li key={id}>
                  <a href={href} onClick={() => setIsOpen(false)} className="flex min-h-[3.25rem] items-center text-base font-semibold text-slate-100 hover:text-cyan-200">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      ) : null}
    </header>
  );
};
