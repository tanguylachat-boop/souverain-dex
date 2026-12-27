import { useEffect, useRef } from "react";
import type { Reglage } from "./messages";

/**
 * Les objets en verre du site : leur réglage et leur image d'attente, rendue
 * dans la même pose (scripts/objets/rendre.ts), en grand et en petit.
 */
const FORMES = {
  x: { reglage: { shape: 0, rot: [0.42, -0.5], sway: [0.3, 0.75] }, file: "verre-x" },
  anneau: { reglage: { shape: 1, rot: [0.55, 0.5], sway: [0.22, 0.4] }, file: "verre-anneau" },
  // De face, presque immobile : « 90 jours » se lit dans son creux.
  face: { reglage: { shape: 1, rot: [0.16, -0.2], sway: [0.1, 0.16] }, file: "verre-anneau-face" },
} as const satisfies Record<string, { reglage: Reglage; file: string }>;

/**
 * Un objet en verre. L'image arrive juste après le premier texte et flotte
 * doucement (CSS) ; au repos, après l'affichage, un fil à part la remplace par le vrai
 * objet, qui tourne et suit le défilement. Décoratif : masqué aux lecteurs
 * d'écran, fixe avec le mouvement réduit.
 */
export function Verre({
  forme,
  className = "",

  sizes = "(min-width: 768px) 430px, 200px",
}: {
  forme: keyof typeof FORMES;
  className?: string;
  /** La largeur affichée, pour choisir la bonne image d'attente. */

  sizes?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const { reglage, file } = FORMES[forme];

  useEffect(() => {
    const el = box.current;
    const target = canvas.current;
    if (!el || !target || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    let gone = false;
    const start = () => {
      import("./moteur")
        .then(({ animate }) => {
          if (gone) return;
          stop = animate(target, reglage, {
            onLive: () => el.classList.add("is-vivant"),
            onLost: () => el.classList.remove("is-vivant"),
          });
        })
        .catch((error: unknown) => console.warn("Objet en verre : image fixe.", error));
    };
    // Safari n'a pas requestIdleCallback : un délai court y suffit.
    const idle = "requestIdleCallback" in window;
    const id = idle ? window.requestIdleCallback(start, { timeout: 2500 }) : setTimeout(start, 700);
    return () => {
      gone = true;
      if (idle) window.cancelIdleCallback(id as number);
      else clearTimeout(id);
      stop?.();
    };
  }, [reglage]);

  return (
    <div ref={box} className={`lx-verre ${className}`.trim()} aria-hidden="true">
      <img
        src={`/visuels/objets/${file}.webp`}
        srcSet={`/visuels/objets/${file}-400.webp 400w, /visuels/objets/${file}.webp 860w`}
        sizes={sizes}
        alt=""
        width={860}
        height={860}
        loading="lazy"
        decoding="async"
      />
      <canvas ref={canvas} />
    </div>
  );
}
