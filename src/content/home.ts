/**
 * La page d'accueil en français (brief de refonte 2027, section 6). Les
 * textes sont définitifs : ils ne se reformulent pas ici. Les espaces
 * insécables ( ) collent un nombre à son unité.
 *
 * Les valeurs variables sont regroupées dans `home` (brief, section 9). Une
 * valeur à `null` masque la phrase ou le bloc correspondant, sans texte de
 * substitution. Rien n'est inventé : ni chiffre, ni témoignage, ni nom de
 * client, ni logo, ni membre d'équipe, ni certification, ni prix.
 */

export const home: {
  capaciteMensuelle: number | null;
  prochainePlace: string | null;
  garantieActive: boolean;
  photoFondateur: boolean;
} = {
  capaciteMensuelle: null, // nombre d'installations par mois
  prochainePlace: null, // ex. "février 2027"
  garantieActive: true, // false masque l'encadré de garantie et la question FAQ associée
  photoFondateur: false, // true affiche public/visuels/fondateur.webp, une vraie photo
};

/** Bloc 1 : le premier écran. */
export const HERO = {
  label: "Agents d'entreprise · PME de Suisse romande · Hébergement suisse",
  title: "Vous êtes 10. Faites tourner votre entreprise comme si vous étiez 30.",
  sub: "LX Studio installe dans chaque service de votre PME des agents qui prospectent, répondent, préparent les offres, facturent et relancent. Ils connaissent tous vos dossiers. Vos données restent en Suisse.",
  primary: "Réserver un diagnostic de 30 minutes",
  secondary: "Voir les études de cas →",
  visual: {
    file: "hero.webp",
    alt: "Le bureau d'une PME suisse tôt le matin, vide et rangé, une lampe allumée, l'atelier visible derrière une vitre.",
  },
} as const;

/** Bloc 2 : le bandeau de faits. */
export const FAITS = [
  "Audit avant toute installation",
  "Résultats contrôlés chaque mois",
  "Données hébergées en Suisse",
  "Code et documentation remis au client",
] as const;

/** Bloc 3 : le problème. */
export const CONSTAT = {
  num: "01",
  label: "Le constat",
  title: "Vous avez plus de travail que de bras, et personne à engager.",
  lines: [
    "Des offres partent en retard. D'autres ne sont jamais relancées.",
    "Vos meilleurs employés passent leurs journées à chercher des informations et à recopier des données.",
    "Tout ce que sait votre entreprise est dans la tête de trois personnes.",
  ],
} as const;

/** Bloc 4 : la solution, un agent par service. */
export const SERVICES = {
  num: "02",
  label: "Ce que nous installons",
  title: "Un agent dans chaque service. Tous connaissent votre entreprise.",
  rows: [
    {
      service: "Vente",
      text: "Il trouve de nouveaux clients, répond à chaque demande dans l'heure et relance chaque offre jusqu'à la réponse.",
    },
    {
      service: "Bureau",
      text: "Il prépare vos offres et vos factures à partir des anciennes, et relance les paiements en retard.",
    },
    {
      service: "Communication",
      text: "Il rédige et publie vos contenus, et assure le suivi de vos clients après chaque prestation.",
    },
    {
      service: "Chaque employé",
      text: "Il a son propre assistant, qui a lu tous vos dossiers et retrouve une information en quelques secondes.",
    },
    {
      service: "Direction",
      text: "Il lit l'ensemble de vos données et vous montre chaque mois où vous perdez de l'argent, et où en gagner.",
    },
  ],
} as const;

/** Bloc 5 : l'image forte, section sombre. */
export const IMAGE =
  "Imaginez un apprenti qui, en trois semaines, connaît chaque client, chaque offre et chaque procédure de votre entreprise. Et qui ne part jamais.";
