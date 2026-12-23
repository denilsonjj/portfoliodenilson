import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Telas ilustrativas em HTML. Os números são inventados; a seção avisa isso logo abaixo das telas.

const Screen = ({ title, meta, label, className, children }: { title: string; meta: string; label: string; className?: string; children: ReactNode }) => (
  <figure className={cn("flex min-w-0 flex-col", className)}>
    <div role="img" aria-label={label} className="flex flex-1 flex-col overflow-hidden rounded-[0.7rem] border border-white/[0.12] bg-[#0a111d]">
      <div className="flex min-h-11 items-center justify-between gap-3 border-b border-white/10 bg-[#0e1827] px-4 text-xs">
        <span className="whitespace-nowrap font-heading text-sm font-semibold text-white">{title}</span>
        <span className="text-right text-slate-400">{meta}</span>
      </div>
      {children}
    </div>
  </figure>
);

type Tone = "default" | "late" | "done";

const toneText: Record<Tone, string> = { default: "text-slate-300", late: "text-[#f5b85b]", done: "text-cyan-200" };
const toneDot: Record<Tone, string> = { default: "bg-slate-500", late: "bg-[#f5b85b]", done: "bg-cyan-300" };

const routes: { name: string; done: number; total: number; status: string; tone: Tone }[] = [
  { name: "Olinda", done: 42, total: 42, status: "Concluída", tone: "done" },
  { name: "Boa Viagem", done: 51, total: 56, status: "Em rota", tone: "default" },
  { name: "Casa Amarela", done: 49, total: 52, status: "Em rota", tone: "default" },
  { name: "Jaboatão", done: 44, total: 54, status: "Atrasada", tone: "late" },
];

const logisticsNumbers = [
  { label: "Entregas", value: "186", detail: "de 204" },
  { label: "No prazo", value: "94%", detail: "meta 95%" },
  { label: "Devoluções", value: "3", detail: "hoje" },
];

export const LogisticsScreen = ({ className }: { className?: string }) => (
  <Screen title="Entregas do dia" meta="Atualizado 15h40" label="Painel logístico com entregas do dia, prazo, devoluções e andamento por rota" className={className}>
    <div className="grid grid-cols-3 divide-x divide-white/10 border-b border-white/10">
      {logisticsNumbers.map(({ label, value, detail }) => (
        <div key={label} className="px-3 py-4 sm:px-5">
          <p className="text-xs text-slate-400">{label}</p>
          <p className="mt-1 font-heading text-2xl font-semibold tabular-nums leading-none text-white sm:text-3xl">{value}</p>
          <p className="mt-1.5 text-xs text-slate-400">{detail}</p>
        </div>
      ))}
    </div>
    <div className="grid flex-1 auto-rows-fr divide-y divide-white/10 px-4 sm:px-5">
      {routes.map(({ name, done, total, status, tone }) => (
        <div key={name} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3 text-xs sm:grid-cols-[6rem_1fr_3.5rem_4.5rem]">
          <span className="font-semibold text-slate-200">{name}</span>
          <span className="order-last col-span-2 h-1.5 rounded-full bg-white/[0.06] sm:order-none sm:col-span-1">
            <span className={cn("block h-full rounded-full", tone === "late" ? "bg-[#f5b85b]" : "bg-cyan-300")} style={{ width: `${(done / total) * 100}%` }} />
          </span>
          <span className="hidden text-right tabular-nums text-slate-300 sm:block">{done}/{total}</span>
          <span className={cn("text-right", toneText[tone])}>{status}</span>
        </div>
      ))}
    </div>
  </Screen>
);

const cashFlow = [
  { month: "Jan", income: 14.2, expense: 10.8 },
  { month: "Fev", income: 12.6, expense: 11.9 },
  { month: "Mar", income: 16.1, expense: 10.4 },
  { month: "Abr", income: 15.3, expense: 12.2 },
  { month: "Mai", income: 17.8, expense: 11.6 },
  { month: "Jun", income: 18.4, expense: 11.2 },
];

const entries = [
  { name: "Honorários mensais", value: "+ R$ 3.800", income: true },
  { name: "Custas processuais", value: "− R$ 640", income: false },
  { name: "Aluguel da sala", value: "− R$ 2.100", income: false },
];

export const CashFlowScreen = ({ className }: { className?: string }) => (
  <Screen title="Fluxo de caixa" meta="Junho" label="Fluxo de caixa com entradas e saídas por mês, saldo e últimos lançamentos" className={className}>
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 px-4 pt-4 sm:px-5">
      <div>
        <p className="text-xs text-slate-400">Saldo do mês</p>
        <p className="mt-1 font-heading text-2xl font-semibold tabular-nums leading-none text-white sm:text-3xl">R$ 7.200</p>
      </div>
      <p className="flex gap-4 text-xs text-slate-300">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-[2px] bg-cyan-300" />Entradas</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-[2px] bg-[#5b8def]" />Saídas</span>
      </p>
    </div>
    <div className="mt-4 flex h-32 flex-1 items-stretch gap-3 px-4 sm:px-5">
      {cashFlow.map(({ month, income, expense }) => (
        <div key={month} className="flex flex-1 flex-col">
          <div className="flex min-h-[6.5rem] flex-1 items-end justify-center gap-0.5 border-b border-white/10">
            <span className="w-full max-w-3 rounded-t-[2px] bg-cyan-300" style={{ height: `${(income / 19) * 100}%` }} />
            <span className="w-full max-w-3 rounded-t-[2px] bg-[#5b8def]" style={{ height: `${(expense / 19) * 100}%` }} />
          </div>
          <span className="pt-1.5 text-center text-xs text-slate-400">{month}</span>
        </div>
      ))}
    </div>
    <div className="mt-3 divide-y divide-white/10 border-t border-white/10 px-4 text-xs sm:px-5">
      {entries.map(({ name, value, income }) => (
        <p key={name} className="flex justify-between gap-3 py-2.5">
          <span className="text-slate-300">{name}</span>
          <span className={cn("font-semibold tabular-nums", income ? "text-cyan-200" : "text-slate-200")}>{value}</span>
        </p>
      ))}
    </div>
  </Screen>
);
