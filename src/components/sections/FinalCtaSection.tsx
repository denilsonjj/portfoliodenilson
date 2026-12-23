import { MessageCircle } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { PortfolioQuoteLink } from "@/components/portfolio/PortfolioQuoteLink";
import { Container } from "@/components/ui/container";
import { GradientButton } from "@/components/ui/gradient-button";
import { siteContent } from "@/data/siteContent";
import { trackEvent } from "@/lib/analytics";
import { formatWhatsAppBrief, whatsappWithMessage } from "@/lib/whatsapp";

type Field = "name" | "brief" | "email";

const isValidEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value);
const labelClass = "block text-sm font-semibold text-slate-200";
const { email: contactEmail } = siteContent.contact.channels;

export const FinalCtaSection = () => {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<{ field: Field; text: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Antes da hidratação o envio iria para a própria página, com os dados no endereço.
  useEffect(() => setReady(true), []);

  const fail = (field: Field, text: string) => {
    setError({ field, text });
    formRef.current?.querySelector<HTMLElement>(`[name="${field}"]`)?.focus();
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const read = (field: Field) => String(values.get(field) ?? "").trim();
    const name = read("name");
    const brief = read("brief");
    const email = read("email");

    if (!name) return fail("name", "Escreva seu nome.");
    if (!brief) return fail("brief", "Conte em uma frase o que você precisa.");
    if (email && !isValidEmail(email)) return fail("email", "Confira o e-mail ou deixe o campo em branco.");

    trackEvent("whatsapp_brief_open", { source: "home_form" });
    window.location.assign(whatsappWithMessage(formatWhatsAppBrief({ name, email, brief })));
  };

  const fieldProps = (field: Field) => ({
    id: `home-${field}`,
    name: field,
    className: "input-dark mt-2 text-base",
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
              className="inline-flex min-h-11 items-center text-slate-200 underline decoration-white/30 underline-offset-4 hover:text-white"
              href={`mailto:${contactEmail}`}
              onClick={() => trackEvent("contact_click", { channel: "email", source: "home_contact" })}
            >
              {contactEmail}
            </a>
          </p>
        </div>

        <form
          id="formulario-contato"
          ref={formRef}
          onSubmit={onSubmit}
          onChange={() => setError(null)}
          noValidate
          className="home-form scroll-mt-24 rounded-xl border border-white/[0.12] bg-[#0a111d] p-5 sm:p-7"
          aria-labelledby="home-form-title"
        >
          <h3 id="home-form-title" className="text-xl font-semibold text-white">Ou deixe a mensagem pronta</h3>
          <fieldset disabled={!ready} className="mt-5 space-y-4">
            <div>
              <label htmlFor="home-name" className={labelClass}>Seu nome</label>
              <input {...fieldProps("name")} type="text" autoComplete="name" maxLength={120} required />
            </div>
            <div>
              <label htmlFor="home-brief" className={labelClass}>O que você precisa?</label>
              <textarea
                {...fieldProps("brief")}
                className="input-dark mt-2 min-h-[7rem] resize-y text-base"
                placeholder="Ex.: controlar o estoque de duas lojas em um lugar só"
                maxLength={4000}
                required
              />
            </div>
            <div>
              <label htmlFor="home-email" className={labelClass}>E-mail <span className="font-normal text-slate-400">(opcional)</span></label>
              <input {...fieldProps("email")} type="email" autoComplete="email" maxLength={254} />
            </div>
            <GradientButton type="submit" variant="secondary" size="large" className="w-full whitespace-nowrap border-cyan-200/40 px-3 text-cyan-100">
              <MessageCircle size={18} aria-hidden="true" /> Continuar no WhatsApp
            </GradientButton>
          </fieldset>
          <p id="home-form-error" role="status" className="text-sm text-rose-200 [&:not(:empty)]:mt-4">{error?.text}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            A mensagem abre pronta no WhatsApp. Confira e toque em Enviar.{" "}
            <a className="text-slate-300 underline underline-offset-4 hover:text-white" href="/privacidade">Privacidade</a>
          </p>
        </form>
      </Container>
    </section>
  );
};
