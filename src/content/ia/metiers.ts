/**
 * Les pages métier. Même gabarit, texte propre à chaque métier, un fichier par
 * page dans `metiers/` : c'est lui que la page importe, pas cette liste, qui
 * sert aux scripts. `/fiduciaires` est la page prioritaire et la plus complète.
 */
import { ADMINISTRATIONS } from "./metiers/administrations.ts";
import { FIDUCIAIRES } from "./metiers/fiduciaires.ts";

export type Metier = {
  slug: string;
  path: string;
  seo: { title: string; description: string; keywords: string };
  hero: { eyebrow: string; title: string; sub: string };
  /** Ce que le système fait, concrètement. */
  tasks: { eyebrow: string; title: string; items: ReadonlyArray<{ title: string; text: string }> };
  problem: { title: string; blocks: readonly string[] };
  difference: {
    title: string;
    rows: ReadonlyArray<{ label: string; generic: string; lx: string }>;
  };
  /** Le cadre légal du métier, avec la source de chaque point (facultatif). */
  legal?: {
    eyebrow: string;
    title: string;
    items: ReadonlyArray<{ title: string; meta: string; text: string }>;
    note: string;
  };
  method: { title: string; steps: ReadonlyArray<{ title: string; meta: string; text: string }> };
  faq: ReadonlyArray<{ q: string; a: string; dossier?: boolean }>;
  form: { title: string; text: string };
  /** Montre la carte du dossier sécurité. */
  dossier: boolean;
};

export const METIERS: ReadonlyArray<Metier> = [FIDUCIAIRES, ADMINISTRATIONS];
