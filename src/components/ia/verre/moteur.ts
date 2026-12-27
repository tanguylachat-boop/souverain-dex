import { followScroll } from "../effects";
import type { DeOuvrier, Reglage, VersOuvrier } from "./messages";

/**
 * Le côté page des objets en verre : un seul ouvrier pour tous les objets, à
 * qui l'on dit lesquels sont à l'écran, où en est le défilement et où est la
 * souris. Rien n'est dessiné ici.
 */
type Suivi = { onLive: () => void; onLost: () => void };

const MAX_PX = 640;
const suivis = new Map<number, Suivi>();
let ouvrier: Worker | null = null;
let numero = 0;

function dire(message: VersOuvrier, transfert: Transferable[] = []) {
  ouvrier?.postMessage(message, transfert);
}

function engager() {
  if (ouvrier) return;
  ouvrier = new Worker(new URL("./ouvrier.ts", import.meta.url), { type: "module" });
  ouvrier.onmessage = ({ data }: MessageEvent<DeOuvrier>) => {
    const suivi = suivis.get(data.id);
    if (data.type === "vivant") suivi?.onLive();
    else suivi?.onLost();
  };
  ouvrier.onerror = (event) => {
    console.warn("Objets en verre : images fixes.", event.message);
    suivis.forEach((suivi) => suivi.onLost());
  };
  followScroll(() => {
    if (suivis.size > 0) dire({ type: "defile", y: window.scrollY });
  });
  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse" || suivis.size === 0) return;
      dire({
        type: "souris",
        x: event.clientX / window.innerWidth - 0.5,
        y: event.clientY / window.innerHeight - 0.5,
      });
    },
    { passive: true },
  );
}

/**
 * Confie un canvas à l'ouvrier et renvoie la fonction d'arrêt. Un navigateur
 * qui ne sait pas dessiner hors de la page (Safari avant 17) garde l'image.
 */
export function animate(canvas: HTMLCanvasElement, reglage: Reglage, suivi: Suivi): () => void {
  if (!("transferControlToOffscreen" in canvas) || typeof Worker === "undefined") return () => {};
  engager();
  numero += 1;
  const id = numero;
  suivis.set(id, suivi);
  const horsPage = canvas.transferControlToOffscreen();
  dire({ type: "naitre", id, canvas: horsPage, reglage }, [horsPage]);
  const observer = new IntersectionObserver(([entry]) => {
    const px = canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2);
    dire({
      type: "vue",
      id,
      visible: entry?.isIntersecting ?? false,
      px: Math.round(Math.min(MAX_PX, px)),
      y: window.scrollY,
    });
  });
  observer.observe(canvas);
  return () => {
    observer.disconnect();
    suivis.delete(id);
    dire({ type: "finir", id });
  };
}
