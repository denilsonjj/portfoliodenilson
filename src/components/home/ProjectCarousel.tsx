import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { ArrowLink } from "@/components/home/ArrowLink";
import { Stars } from "@/components/home/Stars";
import { PortfolioQuoteLink } from "@/components/portfolio/PortfolioQuoteLink";
import { GradientButton } from "@/components/ui/gradient-button";
import { carouselProjects, type CarouselProject } from "@/data/homeContent";
import { projectPath } from "@/data/portfolio";
import { useInView } from "@/hooks/useInView";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const count = carouselProjects.length;

/** Distância até o slide atual, dando a volta: 0 é o atual, 1 o próximo, -1 o anterior. */
const offsetFrom = (slide: number, current: number) => {
  const distance = (slide - current + count) % count;
  return distance > count / 2 ? distance - count : distance;
};

const Window = ({ label, className, children }: { label: string; className?: string; children: ReactNode }) => (
  <div className={cn("overflow-hidden rounded-[0.6rem] border border-white/20 bg-[#101a29] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)]", className)}>
    <p className="flex h-8 items-center gap-2 border-b border-white/10 px-3 text-xs text-slate-300">
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" aria-hidden="true" />
      {label}
    </p>
    {children}
  </div>
);

const SlideStage = ({ project, preload }: { project: CarouselProject; preload: boolean }) => {
  // Fora da tela o navegador não buscaria a imagem do próximo slide, e ele entraria vazio.
  const imageProps = { loading: preload ? "eager" : "lazy", decoding: "async", draggable: false } as const;

  if (project.kind === "quote") {
    return (
      <figure className="px-5 py-8 sm:px-10">
        <Stars label="Nota 5 de 5" className="[&_svg]:h-6 [&_svg]:w-6" />
        <blockquote className="mt-5 text-balance font-heading text-[1.6rem] font-medium leading-[1.2] text-white sm:text-4xl lg:text-[2.6rem]">
          “{project.quote}”
        </blockquote>
        <figcaption className="mt-5 text-sm text-slate-300">Avaliação do cliente na 99Freelas</figcaption>
      </figure>
    );
  }

  const { image, phone } = project.project;
  if (!image) return null;
  const { alt, ...file } = image;

  if (project.kind === "site") {
    return (
      <div className="relative w-full px-4 pb-6 pt-4 sm:px-8">
        <Window label={project.windowLabel} className="mr-[13%]">
          <img {...imageProps} {...file} alt={alt} className="block h-auto w-full" />
        </Window>
        {phone ? (
          <div className="absolute bottom-2 right-4 w-[25%] overflow-hidden rounded-[0.7rem] border-[3px] border-[#1c2a3d] bg-[#101a29] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.95)] sm:right-8 sm:w-[21%] sm:rounded-[1.1rem] sm:border-4">
            <img {...imageProps} src={phone.src} width={phone.width} height={phone.height} alt={phone.alt} className="block h-auto w-full" />
          </div>
        ) : null}
      </div>
    );
  }

  // No celular as telas entram ampliadas e cortadas à direita, para o texto delas continuar legível.
  return project.kind === "planner" ? (
    <Window label={project.windowLabel} className="ml-4 w-full self-end rounded-b-none rounded-r-none border-b-0 border-r-0 sm:ml-8">
      <div className="h-[16.5rem] overflow-hidden sm:h-[21rem] lg:h-[22rem]">
        <img {...imageProps} {...file} alt={alt} className="block h-auto w-[45rem] max-w-none -translate-x-[6.7rem] sm:w-full sm:min-w-[50rem] sm:translate-x-0" />
      </div>
    </Window>
  ) : (
    <Window label={project.windowLabel} className="ml-4 w-full self-end rounded-b-none rounded-r-none border-b-0 border-r-0 sm:mx-8 sm:max-w-[31rem] sm:self-center sm:rounded-[0.6rem] sm:border">
      <div className="h-[16.5rem] overflow-hidden sm:h-auto">
        <img {...imageProps} {...file} alt={alt} className="block h-auto w-[34rem] max-w-none sm:w-full" />
      </div>
    </Window>
  );
};

const Slide = ({ item, preload }: { item: CarouselProject; preload: boolean }) => {
  const context = <span className="sr-only">, {item.name}</span>;

  return (
    <div className="grid h-full grid-rows-[auto_1fr] lg:grid-cols-[1.5fr_1fr] lg:grid-rows-1">
      <div className="flex min-h-[19rem] items-center justify-center overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_30%_0%,#14304a,#0a131f_70%)] sm:min-h-[26rem] lg:border-b-0 lg:border-r">
        <SlideStage project={item} preload={preload} />
      </div>
      <div className="flex flex-col p-5 sm:p-8 lg:justify-center lg:p-10">
        <p className="text-sm font-semibold text-cyan-200">{item.tool}</p>
        <h3 className="mt-2 text-balance text-2xl font-semibold leading-tight text-white md:text-3xl">{item.title}</h3>
        <p className="mt-3 text-base leading-relaxed text-slate-300 md:mt-4">{item.delivered}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-1 pt-5 lg:mt-0 lg:pt-7">
          <GradientButton asChild className="h-12 px-6">
            <PortfolioQuoteLink
              source="home_case"
              context={{ project: item.project }}
              message={item.message}
              label={<span>Quero algo parecido{context}</span>}
            />
          </GradientButton>
          {item.project.liveUrl ? (
            <a
              href={item.project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-cyan-200 underline-offset-4 transition-colors duration-300 hover:text-white hover:underline"
              onClick={() => trackEvent("case_open", { project: item.project.slug, source: "home_case" })}
            >
              <span>Ver o site no ar{context}</span> <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : (
            <ArrowLink href={projectPath(item.project)} onClick={() => trackEvent("case_open", { project: item.project.slug, source: "home_case" })}>
              <span>Ver projeto{context}</span>
            </ArrowLink>
          )}
        </div>
      </div>
    </div>
  );
};

const arrowClass =
  "grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-[#0c1522] text-cyan-100 transition-colors duration-300 hover:border-cyan-200/60 hover:bg-[#14243a]";

export const ProjectCarousel = () => {
  const [{ index, previous, turn }, setPosition] = useState({ index: 0, previous: 0, turn: 0 });
  const [dragging, setDragging] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);
  const inView = useInView(root, "-20% 0px");
  const near = useInView(root, "600px 0px");
  const playing = inView && !dragging && !keyboardFocus && !tabHidden;

  useEffect(() => {
    const update = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    const settle = window.setTimeout(() => setPosition((current) => ({ ...current, previous: current.index })), 500);
    return () => window.clearTimeout(settle);
  }, [turn]);

  const goTo = (next: number) => setPosition((current) => ({ index: (next + count) % count, previous: current.index, turn: current.turn + 1 }));
  const select = (next: number, control: string) => {
    goTo(next);
    trackEvent("case_carousel", { control, project: carouselProjects[(next + count) % count].name });
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    justDragged.current = false;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start || start.id !== event.pointerId || !track.current) return;
    const distance = event.clientX - start.x;
    if (!start.moved) {
      if (Math.abs(distance) < 8 || Math.abs(distance) < Math.abs(event.clientY - start.y)) return;
      start.moved = true;
      justDragged.current = true;
      track.current.setPointerCapture(event.pointerId);
      setDragging(true);
    }
    track.current.style.setProperty("--drag", `${distance}px`);
  };

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    drag.current = null;
    if (!start?.moved || !track.current) return;
    const distance = event.clientX - start.x;
    const threshold = Math.min(90, track.current.clientWidth * 0.18);
    track.current.style.setProperty("--drag", "0px");
    setDragging(false);
    if (event.type === "pointerup" && Math.abs(distance) > threshold) select(index + (distance < 0 ? 1 : -1), "drag");
  };

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Projetos entregues"
      className="home-carousel"
      data-playing={playing || undefined}
      data-dragging={dragging || undefined}
      onFocus={(event) => setKeyboardFocus(event.target.matches(":focus-visible"))}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setKeyboardFocus(false)}
    >
      <div
        ref={track}
        className="home-carousel-track rounded-xl border border-cyan-200/20 bg-[#0c1522]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={(event) => {
          // Depois de arrastar, soltar não deve abrir o link que estava embaixo do dedo.
          if (justDragged.current) event.preventDefault();
        }}
      >
        {carouselProjects.map((item, slide) => {
          const leaving = slide === previous && slide !== index;
          const offset = offsetFrom(slide, index);
          // Durante a troca, só os dois slides envolvidos se movem à vista. Os outros mudam de lado sem cruzar a tela.
          const jumps = index !== previous && slide !== index && !leaving;
          return (
            <div
              key={item.name}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slide + 1} de ${count}: ${item.name}`}
              className="home-carousel-slide"
              data-current={offset === 0 || undefined}
              data-jump={jumps || undefined}
              style={{ "--offset": offset } as CSSProperties}
            >
              <Slide item={item} preload={near} />
            </div>
          );
        })}
      </div>

      {/* Controles à esquerda: no celular, o canto direito é do botão flutuante. */}
      <div className="mt-4 flex items-center gap-4">
        <div className="flex gap-2">
          <button type="button" className={arrowClass} aria-label="Projeto anterior" onClick={() => select(index - 1, "previous")}><ChevronLeft size={20} aria-hidden="true" /></button>
          <button type="button" className={arrowClass} aria-label="Próximo projeto" onClick={() => select(index + 1, "next")}><ChevronRight size={20} aria-hidden="true" /></button>
        </div>
        <div className="flex">
          {carouselProjects.map((item, slide) => (
            <button
              key={item.name}
              type="button"
              className="group grid h-11 min-w-8 place-items-center sm:min-w-11"
              aria-label={`Mostrar projeto ${slide + 1} de ${count}: ${item.name}`}
              aria-current={slide === index || undefined}
              onClick={() => select(slide, "marker")}
            >
              <span className={cn("home-carousel-marker", slide === index ? "w-8 bg-white/25 sm:w-10" : "w-5 bg-white/25 group-hover:bg-white/50")}>
                {slide === index ? <span key={turn} className="home-carousel-progress" onAnimationEnd={() => goTo(index + 1)} /> : null}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
