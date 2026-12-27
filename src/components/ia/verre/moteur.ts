import { followScroll } from "../effects";
import type { DeOuvrier, Reglage, VersOuvrier } from "./messages";

/**
 * Le côté page des objets en verre : un seul ouvrier pour tous les objets, à
 * qui l'on dit lesquels sont à l'écran, où en est le défilement et où est la
 * souris. Rien n'est dessiné ici.
 */
type Suivi = { onLive: () => void; onLost: () => void };

/**
 * Chaque forme garde son canvas toute la visite. Revenir sur l'accueil le
 * repose, déjà en mouvement, au lieu de créer un contexte WebGL de plus :
 * Safari n'en accepte qu'une quinzaine et tarde à oublier les anciens.
 */
type Toile = { id: number; canvas: HTMLCanvasElement; vivant: boolean; suivi: Suivi | null };

const MAX_PX = 640;
const toiles = new Map<string, Toile>();
let ouvrier: Worker | null = null;
let numero = 0;

function dire(message: VersOuvrier, transfert: Transferable[] = []) {
  ouvrier?.postMessage(message, transfert);
}

function engager() {
  if (ouvrier) return;
  ouvrier = new Worker(new URL("./ouvrier.ts", import.meta.url), { type: "module" });
  ouvrier.onmessage = ({ data }: MessageEvent<DeOuvrier>) => {
    for (const [forme, toile] of toiles) {
      if (toile.id !== data.id) continue;
      if (data.type === "vivant") {
        toile.vivant = true;
        toile.suivi?.onLive();
      } else {
        toiles.delete(forme);
        toile.suivi?.onLost();
      }
    }
  };
  ouvrier.onerror = (event) => {
    console.warn("Objets en verre : images fixes.", event.message);
    toiles.forEach((toile) => toile.suivi?.onLost());
  };
  followScroll(() => {
    if (toiles.size > 0) dire({ type: "defile", y: window.scrollY });
  });
  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse" || toiles.size === 0) return;
      dire({
        type: "souris",
        x: event.clientX / window.innerWidth - 0.5,
        y: event.clientY / window.innerHeight - 0.5,
      });
    },
    { passive: true },
  );
}

function creer(forme: string, reglage: Reglage): Toile {
  numero += 1;
  const toile: Toile = {
    id: numero,
    canvas: document.createElement("canvas"),
    vivant: false,
    suivi: null,
  };
  toiles.set(forme, toile);
  const horsPage = toile.canvas.transferControlToOffscreen();
  dire({ type: "naitre", id: toile.id, canvas: horsPage, reglage }, [horsPage]);
  return toile;
}

/**
 * Pose l'objet dans sa boîte et renvoie la fonction qui le reprend. Un
 * navigateur qui ne sait pas dessiner hors de la page (Safari avant 17) garde
 * l'image d'attente.
 */
export function poser(box: HTMLElement, forme: string, reglage: Reglage, suivi: Suivi): () => void {
  const possible = "transferControlToOffscreen" in HTMLCanvasElement.prototype;
  if (!possible || typeof Worker === "undefined") return () => {};
  engager();
  const toile = toiles.get(forme) ?? creer(forme, reglage);
  // La même forme deux fois sur une page : la deuxième garde son image.
  if (toile.suivi) return () => {};
  const { id, canvas } = toile;
  toile.suivi = suivi;
  box.append(canvas);
  if (toile.vivant) suivi.onLive();

  let visible = false;
  const signaler = () => {
    const px = canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2);
    dire({
      type: "vue",
      id,
      visible,
      px: Math.round(Math.min(MAX_PX, px)),
      y: window.scrollY,
    });
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    signaler();
  });
  observer.observe(canvas);
  // Téléphone tourné, fenêtre agrandie : la définition suit la nouvelle taille.
  const taille = new ResizeObserver(() => {
    if (visible) signaler();
  });
  taille.observe(canvas);

  return () => {
    observer.disconnect();
    taille.disconnect();
    visible = false;
    signaler();
    canvas.remove();
    toile.suivi = null;
  };
}
