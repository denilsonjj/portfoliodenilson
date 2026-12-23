import { Mail, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from "react";
import { PortfolioQuoteLink } from "@/components/portfolio/PortfolioQuoteLink";
import { Container } from "@/components/ui/container";
import { GradientButton } from "@/components/ui/gradient-button";
import { siteContent } from "@/data/siteContent";
import { trackEvent } from "@/lib/analytics";
import { formatWhatsAppBrief, whatsappWithMessage } from "@/lib/whatsapp";

type Field = "name" | "brief";

const MAX_TILT = 5;
const labelClass = "block text-sm font-semibold text-slate-200";
const { email: contactEmail } = siteContent.contact.channels;

const emailWithBrief = (name: string, brief: string) => {
  const subject = `Pedido de orçamento: ${name}`;
  const body = `Olá, Denilson!\n\nMeu nome é ${name}.\n\nO que eu preciso:\n${brief}`.replace(/\r?\n/g, "\r\n");
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

export const FinalCtaSection = () => {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<{ field: Field; text: string } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const frame = useRef(0);

  // Antes da hidratação o envio iria para a própria página, com os dados no endereço.
  useEffect(() => {
    setReady(true);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const readForm = () => {
    if (!form.current) return null;
    const values = new FormData(form.current);
    const read = (field: Field) => String(values.get(field) ?? "").trim();
    const name = read("name");
    const brief = read("brief");
    if (name && brief) return { name, brief };

    const field: Field = name ? "brief" : "name";
    setError({ field, text: name ? "Conte em uma frase o que você precisa." : "Escreva seu nome." });
    form.current.querySelector<HTMLElement>(`[name="${field}"]`)?.focus();
    return null;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = readForm();
    if (!values) return;
    trackEvent("whatsapp_brief_open", { source: "home_form" });
    window.location.assign(whatsappWithMessage(formatWhatsAppBrief(values)));
  };

  const sendByEmail = () => {
    const values = readForm();
    if (!values) return;
    trackEvent("contact_click", { channel: "email", source: "home_form" });
    window.location.assign(emailWithBrief(values.name, values.brief));
  };

  const setTilt = (x: number, y: number) => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const style = form.current?.style;
      style?.setProperty("--tilt-x", `${((0.5 - y) * 2 * MAX_TILT).toFixed(2)}deg`);
      style?.setProperty("--tilt-y", `${((x - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`);
      style?.setProperty("--glow-x", `${((x - 0.5) * 100).toFixed(1)}%`);
      style?.setProperty("--glow-y", `${((y - 0.5) * 100).toFixed(1)}%`);
    });
  };

  // A posição vem da moldura, que não inclina. Medir o próprio cartão faria o ângulo oscilar.
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    setTilt((event.clientX - left) / width, (event.clientY - top) / height);
  };

  const fieldProps = (field: Field) => ({
    id: `home-${field}`,
    name: field,
    "aria-invalid": error?.field === field || undefined,
    "aria-describedby": error?.field === field ? "home-form-error" : undefined,
  });

  return (
    <section id="contato" className="home-final scroll-mt-16 border-t border-white/10 py-12 md:py-24" aria-labelledby="contact-title">
      <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <div>
          <h2 id="contact-title" className="text-balance text-[clamp(1.8rem,9.2vw,2.25rem)] font-semibold leading-[1.06] text-white sm:text-5xl lg:text-[3.35rem]">
            Me conte o que está <span className="accent-text italic">dando trabalho</span> na sua empresa.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            Você fala direto comigo. Respondo em até 24h úteis e a conversa inicial é sem compromisso.
          </p>
          <GradientButton asChild size="large" className="mt-7 h-[3.25rem] w-full text-base font-bold sm:w-auto">
            <PortfolioQuoteLink source="home_contact" label="Chamar no WhatsApp" />
          </GradientButton>
          <p className="mt-4 text-sm text-slate-400">
            Prefere e-mail?{" "}
            <a
              className="inline-flex min-h-11 items-center text-slate-200 underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:text-white"
              href={`mailto:${contactEmail}`}
              onClick={() => trackEvent("contact_click", { channel: "email", source: "home_contact" })}
            >
              {contactEmail}
            </a>
          </p>
        </div>

        <div className="home-tilt" onPointerMove={onPointerMove} onPointerLeave={() => setTilt(0.5, 0.5)}>
          <form
            id="formulario-contato"
            ref={form}
            onSubmit={onSubmit}
            onChange={() => setError(null)}
            noValidate
            className="home-form home-tilt-card scroll-mt-24 rounded-xl border border-white/[0.12] bg-[#0a111d] p-5 sm:p-7"
            aria-labelledby="home-form-title"
          >
            <span className="home-tilt-glow" aria-hidden="true"><span /></span>
            <div className="relative">
              <h3 id="home-form-title" className="text-xl font-semibold text-white">Ou deixe a mensagem pronta</h3>
              <fieldset disabled={!ready} className="mt-5">
                <label htmlFor="home-name" className={labelClass}>Seu nome</label>
                <input {...fieldProps("name")} className="input-dark mt-2 text-base" type="text" autoComplete="name" maxLength={120} required />
                <label htmlFor="home-brief" className={`${labelClass} mt-4`}>O que você precisa?</label>
                <textarea
                  {...fieldProps("brief")}
                  className="input-dark mt-2 min-h-[8.5rem] resize-y text-base"
                  placeholder="Ex.: controlar o estoque de duas lojas em um lugar só"
                  maxLength={4000}
                  required
                />
                <GradientButton type="submit" size="large" className="mt-4 h-[3.25rem] w-full whitespace-nowrap px-3 text-base font-bold">
                  <MessageCircle size={18} aria-hidden="true" /> Continuar no WhatsApp
                </GradientButton>
                <button
                  type="button"
                  onClick={sendByEmail}
                  className="mx-auto mt-2 flex min-h-11 items-center gap-2 px-3 text-sm font-semibold text-slate-300 underline-offset-4 transition-colors duration-300 hover:text-white hover:underline"
                >
                  <Mail size={16} aria-hidden="true" /> Enviar por e-mail
                </button>
              </fieldset>
              <p id="home-form-error" role="status" className="text-center text-sm text-rose-200 [&:not(:empty)]:mt-2">{error?.text}</p>
              <p className="mt-2 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-400">
                A mensagem abre pronta. Confira e toque em Enviar.{" "}
                <a className="-my-3 inline-block py-3 text-slate-300 underline underline-offset-4 transition-colors duration-300 hover:text-white" href="/privacidade">Privacidade</a>
              </p>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
};
