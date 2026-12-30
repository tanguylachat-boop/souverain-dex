/**
 * Le seul fichier de textes du chunk principal : chaque visiteur le télécharge,
 * quelle que soit la page. Les coordonnées et les noms des offres alimentent le
 * graphe de l'éditeur (lib/seo.ts), les balises par défaut servent aux pages 404
 * et d'erreur. Le texte d'une page va dans le fichier de cette page, pas ici.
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

/**
 * Le nom des offres dans le graphe de l'éditeur. La clé est l'adresse de la
 * page, dont le titre reprend ce nom (metiers/).
 */
export const OFFRES = {
  fiduciaires: "IA et automatisation pour fiduciaires en Suisse",
  administrations: "IA pour polices et administrations, sur vos serveurs",
} as const;

/** Les balises des pages 404 et d'erreur. La description est aussi celle de l'accueil. */
export const SEO_DEFAUT = {
  title: "Page introuvable | LX Studio",
  description:
    "LX Studio installe dans chaque service de votre PME des agents IA qui prospectent, répondent, préparent les offres et facturent. Données hébergées en Suisse.",
} as const;
