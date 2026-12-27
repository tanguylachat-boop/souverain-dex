import { useEffect, useState, type RefObject } from "react";

/**
 * Le mouvement du site, sans librairie : l'apparition des blocs, les
 * chiffres qui montent et le suivi du défilement. Les transitions sont en CSS ;
 * ici, on pose des classes et des variables. Avec prefers-reduced-motion, ou
 * sans IntersectionObserver, tout est posé d'emblée.
 */
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fait monter le premier nombre d'un texte de 0 à sa valeur, une fois (« 41 % », « Plus de 60 % »). */
function countUp(el: HTMLElement) {
  const text = el.textContent ?? "";
  const match = /\d+/.exec(text);
  if (!match) return;
  const target = Number(match[0]);
  const before = text.slice(0, match.index);
  const after = text.slice(match.index + match[0].length);
  const start = performance.now();
  const duration = 1300;
  function step(now: number) {
    const t = Math.min(1, (now - start) / duration);
    el.textContent = `${before}${Math.round(target * (1 - (1 - t) ** 4))}${after}`;
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/** Chaque `[data-rv]` reçoit la classe `in` quand il entre dans l'écran ; chaque `[data-compte]` se met à compter. */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scope = root.current;
    if (!scope) return;
    const targets = Array.from(scope.querySelectorAll<HTMLElement>("[data-rv]:not(.in)"));
    if (calm() || !("IntersectionObserver" in window)) {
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
      { rootMargin: "0px 0px -10% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    const counters = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          countUp(entry.target as HTMLElement);
          counters.unobserve(entry.target);
        }
      },
      { threshold: 0.6 },
    );
    scope
      .querySelectorAll<HTMLElement>("[data-compte]")
      .forEach((element) => counters.observe(element));
    return () => {
      observer.disconnect();
      counters.disconnect();
    };
  }, [root]);
}

/* --------------------------------------------------------------------------
 * Le défilement : un seul écouteur pour toute la page, une lecture par image.
 * ------------------------------------------------------------------------ */
const followers = new Set<() => void>();
let asked = 0;

function tick() {
  asked = 0;
  followers.forEach((follow) => follow());
}
function wake() {
  if (!asked) asked = requestAnimationFrame(tick);
}

/** Appelle `follow` tout de suite, puis à chaque défilement ou changement de taille. */
export function followScroll(follow: () => void): () => void {
  if (followers.size === 0) {
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake, { passive: true });
  }
  followers.add(follow);
  follow();
  return () => {
    followers.delete(follow);
    if (followers.size > 0) return;
    window.removeEventListener("scroll", wake);
    window.removeEventListener("resize", wake);
  };
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * L'avancée dans une section plus haute que l'écran, dont le contenu est collé
 * (`position: sticky`) : `--p` va de 0 à 1 entre le moment où elle touche le
 * haut de l'écran et celui où elle le quitte.
 */
export function useStickyProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (progress: number) => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return followScroll(() => {
      const box = el.getBoundingClientRect();
      const p = clamp(-box.top / Math.max(1, box.height - window.innerHeight));
      el.style.setProperty("--p", p.toFixed(4));
      onProgress(p);
    });
  }, [ref, onProgress]);
}

/** Le passage d'un bloc dans l'écran, pour une parallaxe : `--q` va de 0 (il entre) à 1 (il sort). */
export function usePassage(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || calm()) return;
    return followScroll(() => {
      const box = el.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      const q = clamp((window.innerHeight - box.top) / (window.innerHeight + box.height));
      el.style.setProperty("--q", q.toFixed(4));
    });
  }, [ref]);
}

/**
 * Vrai une fois la page chargée et au repos, ou dès le premier défilement.
 * Pour ce qui est lourd et juste sous le premier écran : rien ne passe avant
 * le premier texte sur un réseau lent.
 */
export function useAfterLoad(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const go = () => setReady(true);
    const settle = () => {
      timer = setTimeout(go, 600);
    };
    window.addEventListener("scroll", go, { once: true, passive: true });
    if (document.readyState === "complete") settle();
    else window.addEventListener("load", settle, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", go);
      window.removeEventListener("load", settle);
    };
  }, []);
  return ready;
}
