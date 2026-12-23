import { cn } from "@/lib/utils";

const STAR = "M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z";

// A última estrela é preenchida só até a fração da nota (4,87 não vira 5).
export const Stars = ({ rating = 5, className }: { rating?: number; className?: string }) => (
  <span className={cn("inline-flex gap-0.5 text-[#ffd166]", className)} role="img" aria-label={`Nota ${rating.toLocaleString("pt-BR")} de 5`}>
    {Array.from({ length: 5 }, (_, index) => {
      const fill = Math.min(1, Math.max(0, rating - index));
      return (
        <svg key={index} viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
          {fill < 1 && <path d={STAR} opacity="0.28" />}
          {fill > 0 && <path d={STAR} style={fill < 1 ? { clipPath: `inset(0 ${Math.round((1 - fill) * 100)}% 0 0)` } : undefined} />}
        </svg>
      );
    })}
  </span>
);
