import { useEffect, useState, type RefObject } from "react";

/** Diz se o elemento está na tela. Começa em `false`, igual no servidor e no navegador. */
export const useInView = (ref: RefObject<Element>, rootMargin = "0px") => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
};
