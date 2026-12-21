/**
 * Ce qui est commun à toutes les pages : coordonnées, navigation, pied de
 * page, ligne de confiance. Tout texte visible vit ici ou dans les autres
 * fichiers de `content/ia/`, jamais dans un composant.
 *
 * Règles : vouvoiement, français de Suisse, aucun tiret long, aucune
 * statistique inventée. Ce qui manque n'est pas inventé : il est listé dans
 * docs/a-completer.md et la phrase est écrite pour tenir sans la donnée.
 */

export const SITE = {
  name: "LX Studio",
  url: "https://lxstudio.ch",
  email: "contact@lxstudio.ch",
  phone: "078 703 88 00",
  phoneHref: "tel:+41787038800",
  founder: "Tanguy Lachat",
  address: {
    street: "Rue des Romains 25",
    zip: "2854",
    city: "Bassecourt",
    region: "Jura",
    country: "Suisse",
  },
  /** Lien de réservation du diagnostic : l'événement « Rendez-vous de 30 min » de cal.com/lx-studio (vérifié le 26.10.2026). */
  bookingHref: "https://cal.com/lx-studio/30min",
  /** Numéro IDE et statut TVA, tels qu'ils figurent sur les factures LX Studio. */
  ide: "CHE-325.224.095",
  vat: "Non assujettie à la TVA (art. 10 al. 2 let. a LTVA)",
  /**
   * Fiches publiques de LX Studio, relevées le 20.11.2026. `googleReview` ouvre
   * directement le formulaire d'avis de la fiche Google (lien court à envoyer
   * aux clients : lxstudio.ch/avis, voir src/routes/avis.tsx).
   */
  profiles: {
    googleMaps: "https://www.google.com/maps?cid=10851161416904390016",
    googleReview: "https://search.google.com/local/writereview?placeid=ChIJFaXReUSuPosRgLUCF9ERl5Y",
    localCh: "https://www.local.ch/fr/d/bassecourt/2854/lx-studio-xEPs7H4uAIxvyhFpUfwSlA",
  },
} as const;

/** Un lien de réservation, ou le formulaire de la page si le lien manque. */
export function bookingHref(fallback = "#diagnostic"): string {
  return SITE.bookingHref || fallback;
}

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
