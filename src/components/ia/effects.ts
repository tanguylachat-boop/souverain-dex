import { useEffect, type RefObject } from "react";

/**
 * La seule animation du site (brief de refonte, section 4) : chaque
 * `[data-rv]` reçoit la classe `in` quand il entre dans l'écran, une fois.
 * La transition elle-même (opacité, 12px, 400ms) est dans base.css. Sans
 * IntersectionObserver, ou avec prefers-reduced-motion, tout est posé
 * d'emblée. Rien n'est révélé à l'intérieur d'un <details> : il s'ouvre
 * sans animation.
 */
const TARGETS = "[data-rv]:not(.in), .ia-words:not(.in)";

export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scope = root.current;
    if (!scope) return;
    const targets = Array.from(scope.querySelectorAll<HTMLElement>(TARGETS));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [root]);
}
