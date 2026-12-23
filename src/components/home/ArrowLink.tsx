import { ArrowRight } from "lucide-react";
import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** Link de texto com seta e área de toque de 44px. */
export const ArrowLink = ({ className, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a
    className={cn(
      "group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan-200 underline-offset-4 transition-colors duration-300 hover:text-white hover:underline",
      className,
    )}
    {...props}
  >
    {children}
    <ArrowRight size={16} aria-hidden="true" className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
  </a>
);
