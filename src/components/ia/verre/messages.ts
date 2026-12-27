/** Les échanges entre la page (moteur.ts) et le fil qui dessine (ouvrier.ts). */
export type Reglage = {
  /** 0 : le X, 1 : l'anneau (voir glsl.ts). */
  shape: 0 | 1;
  /** La pose de départ, celle de l'image d'attente. */
  rot: readonly [number, number];
  /** L'amplitude du balancement et de la rotation au défilement, autour de cette pose. */
  sway: readonly [number, number];
};

export type VersOuvrier =
  | { type: "naitre"; id: number; canvas: OffscreenCanvas; reglage: Reglage }
  | { type: "vue"; id: number; visible: boolean; px: number; y: number }
  | { type: "defile"; y: number }
  | { type: "souris"; x: number; y: number }
  | { type: "finir"; id: number };

/** `vivant` : la première image est prête. `fige` : l'image d'attente reprend sa place. */
export type DeOuvrier = { type: "vivant" | "fige"; id: number };
