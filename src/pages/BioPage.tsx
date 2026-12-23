import { SeoHead } from "@/components/seo/SeoHead";
import { GradientButton } from "@/components/ui/gradient-button";
import { siteContent } from "@/data/siteContent";
import { trackEvent } from "@/lib/analytics";
import { whatsappWithMessage } from "@/lib/whatsapp";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Github,
  Globe2,
  Instagram,
  LayoutGrid,
  Mail,
  MapPin,
  MessageCircle,
  Workflow,
} from "lucide-react";
import logo from "../assets/logo.webp";

const topics = [
  { id: "sistemas", label: "Sistemas sob medida", subject: "um sistema sob medida", icon: LayoutGrid },
  { id: "sites", label: "Sites e lojas virtuais", subject: "um site ou uma loja virtual", icon: Globe2 },
  { id: "dashboards", label: "Dashboards", subject: "um dashboard para acompanhar indicadores", icon: BarChart3 },
  { id: "automacoes", label: "Automações", subject: "uma automação para minha empresa", icon: Workflow },
];

const socialLinks = [
  { label: "Instagram", href: siteContent.seo.instagram, icon: Instagram },
  { label: "GitHub", href: "https://github.com/denilsonjj", icon: Github },
  { label: "E-mail", href: `mailto:${siteContent.contact.channels.email}`, icon: Mail },
];

const contactUrl = whatsappWithMessage("Olá, Denilson! Vim pelo link da bio e gostaria de conversar sobre um projeto.");

export const bioSeo = {
  title: "Denilson Junior | Desenvolvedor web e analista de dados",
  description: "Fale com Denilson Junior pelo WhatsApp sobre sistemas sob medida, sites, dashboards e automação. Atendimento na Grande Recife e online.",
};

const BioPage = () => (
  <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,#123045_0%,#08121e_42%,#06080d_80%)] px-4 py-6 text-white sm:px-6 sm:py-12">
    <SeoHead {...bioSeo} canonicalPath="/bio" />
    <div className="mx-auto max-w-[40rem]">
      <section aria-labelledby="bio-title" className="rounded-2xl border border-cyan-100/20 bg-[#0a1421]/95 p-5 shadow-[0_24px_64px_-38px_#000] sm:p-8">
        <div className="flex items-center gap-4">
          <img src={logo} alt="" width={64} height={64} className="size-16 shrink-0 rounded-xl border border-cyan-100/25 object-contain" />
          <div className="min-w-0">
            <h1 id="bio-title" className="font-heading text-[clamp(1.5rem,6vw,2.5rem)] font-semibold leading-tight tracking-tight text-white">
              {siteContent.brand.name}
            </h1>
            <p className="mt-1 text-sm leading-snug text-slate-300">Desenvolvedor web e analista de dados</p>
          </div>
        </div>

        <p className="mt-4 text-[0.95rem] leading-relaxed text-slate-200">
          Desenvolvo sistemas sob medida, sites, dashboards e automações para empresas.
        </p>
        <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
          <MapPin size={16} className="mt-px shrink-0 text-cyan-200" aria-hidden="true" />
          <span>Grande Recife · Atendimento online em todo o Brasil</span>
        </p>

        <GradientButton asChild size="large" className="mt-5 min-h-14 w-full justify-between gap-3 rounded-lg px-4 text-base">
          <a
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("bio_whatsapp_click", { source: "bio" })}
          >
            <MessageCircle size={21} className="shrink-0" aria-hidden="true" />
            <span className="flex-1 text-left">Falar no WhatsApp</span>
            <ArrowUpRight size={19} className="shrink-0" aria-hidden="true" />
          </a>
        </GradientButton>
      </section>

      <section aria-labelledby="bio-topics-title" className="mt-6 sm:mt-8">
        <h2 id="bio-topics-title" className="font-heading text-lg font-semibold text-white sm:text-xl">Fale sobre o que você precisa</h2>
        <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3">
          {topics.map(({ id, label, subject, icon: Icon }) => (
            <li key={id}>
              <a
                className="group flex h-full min-h-16 items-center gap-2 rounded-lg border border-slate-600/65 bg-[#0d1927] px-2.5 py-2.5 text-sm font-semibold leading-snug text-white transition-colors duration-300 hover:border-cyan-200/60 hover:bg-[#14293a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 sm:gap-3 sm:px-4"
                href={whatsappWithMessage(`Olá, Denilson! Vim pelo link da bio e quero conversar sobre ${subject}.`)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} no WhatsApp`}
                onClick={() => trackEvent("bio_whatsapp_click", { source: "bio_topic", service: id })}
              >
                <Icon size={18} className="shrink-0 text-cyan-200" aria-hidden="true" />
                <span className="min-w-0 flex-1">{label}</span>
                <ArrowUpRight size={14} className="hidden shrink-0 text-slate-300 sm:block" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="Projetos, pacotes e avaliações" className="mt-6 flex flex-wrap gap-x-5 border-t border-slate-700/80 pt-2 text-sm font-semibold sm:mt-8">
        <a className="inline-flex min-h-11 items-center gap-1.5 text-cyan-100 underline-offset-4 hover:underline" href="/portfolio#cases" onClick={() => trackEvent("bio_projects_click", { source: "bio" })}>
          Ver projetos <ArrowRight size={15} aria-hidden="true" />
        </a>
        <a className="inline-flex min-h-11 items-center gap-1.5 text-cyan-100 underline-offset-4 hover:underline" href="/servicos#catalogo" onClick={() => trackEvent("bio_services_click", { source: "bio" })}>
          Ver pacotes e preços <ArrowRight size={15} aria-hidden="true" />
        </a>
        <a className="inline-flex min-h-11 items-center gap-1.5 text-cyan-100 underline-offset-4 hover:underline" href={siteContent.testimonial.profileUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("bio_reviews_click", { source: "bio" })}>
          Avaliações no 99Freelas <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>

      <nav aria-label="Outros canais" className="mt-3 flex flex-wrap gap-x-5 text-sm text-slate-300">
        {socialLinks.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-cyan-100"
            href={href}
            target={href.startsWith("https:") ? "_blank" : undefined}
            rel={href.startsWith("https:") ? "noopener noreferrer" : undefined}
            onClick={() => trackEvent("bio_social_click", { social: label })}
          >
            <Icon size={16} aria-hidden="true" />{label}
          </a>
        ))}
      </nav>
    </div>
  </main>
);

export default BioPage;
