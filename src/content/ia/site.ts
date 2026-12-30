/**
 * Ce que la coque de chaque page affiche : navigation, pied de page, ligne de
 * confiance, avec les coordonnées de `commun.ts`. Tout texte visible vit dans
 * les fichiers de `content/`, jamais dans un composant.
 *
 * Règles : vouvoiement, français de Suisse, aucun tiret long, aucune
 * statistique inventée. Ce qui manque n'est pas inventé : il est listé dans
 * docs/a-completer.md et la phrase est écrite pour tenir sans la donnée.
 */
export { SITE, bookingHref } from "./commun.ts";

export const NAV = {
  brand: "LX Studio",
  menuLabel: "Menu",
  closeLabel: "Fermer",
  /**
   * Les liens du centre de l'en-tête. « Analyses » est le nouveau libellé de
   * /ressources (l'adresse ne change pas). Les pages fiduciaires et
   * administrations ne sont plus dans le menu : elles restent dans le pied
   * de page, sous « Secteurs réglementés ».
   */
  links: [
    { to: "/", hash: "methode", label: "Méthode" },
    { to: "/", hash: "etudes-de-cas", label: "Études de cas" },
    { to: "/securite", label: "Sécurité" },
    { to: "/ressources", label: "Analyses" },
  ],
  /** Le bouton principal de l'en-tête : il ouvre la réservation (SITE.bookingHref). */
  cta: { label: "Réserver un diagnostic" },
} as const;

/** Ligne de confiance sous les boutons du premier écran. */
export const TRUST = [
  "Installé sur site",
  "Conçu pour la nLPD",
  "Basé dans le Jura, actif dans toute la Suisse romande",
] as const;

export const FOOTER = {
  brand: "LX Studio",
  contactTitle: "Coordonnées",
  columns: [
    {
      title: "Secteurs réglementés",
      links: [
        { to: "/fiduciaires", label: "Fiduciaires" },
        { to: "/administrations", label: "Polices et administrations" },
      ],
    },
    {
      title: "Sécurité et analyses",
      links: [
        { to: "/securite", label: "Sécurité et conformité" },
        { to: "/securite", hash: "dossier", label: "Dossier sécurité (PDF)" },
        { to: "/ressources", label: "Analyses" },
      ],
    },
    {
      title: "Informations légales",
      links: [
        { to: "/mentions-legales", label: "Mentions légales" },
        { to: "/politique-de-confidentialite", label: "Politique de confidentialité" },
      ],
    },
  ],
  /**
   * « Hébergement en Suisse » dans le brief : précisé, car le site lui-même
   * est servi par Vercel (États-Unis) ; ce sont les agents qui sont en Suisse.
   */
  baseline: "LX Studio, Bassecourt, Jura. Agents hébergés en Suisse.",
  /** L'autre activité de LX Studio, sur son propre site. */
  sister: {
    lead: "Autre activité de LX Studio :",
    label: "LX Atelier, visualisation 3D immobilière",
    href: "https://www.lxatelier.ch/",
  },
} as const;

export const SEO_BASE = {
  siteName: "LX Studio",
  locale: "fr_CH",
  keywords:
    "IA locale Suisse, IA on-premise Suisse romande, IA souveraine entreprise, intelligence artificielle fiduciaire, IA conforme nLPD, automatisation administrative IA, IA Jura, IA Neuchâtel, IA Lausanne, IA Genève",
} as const;
