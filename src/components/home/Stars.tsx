import { cn } from "@/lib/utils";

/** Cinco estrelas cheias. Com `label`, viram a nota de uma avaliação; sem ele, são só decoração. */
export const Stars = ({ label, className }: { label?: string; className?: string }) => (
  <span className={cn("inline-flex gap-0.5 text-[#ffd166]", className)} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
    {Array.from({ length: 5 }, (_, index) => (
      <svg key={index} viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" />
      </svg>
    ))}
  </span>
);
