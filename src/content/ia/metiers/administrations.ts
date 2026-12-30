import { OFFRES } from "../commun.ts";
import type { Metier } from "../metiers.ts";

export const ADMINISTRATIONS: Metier = {
  slug: "administrations",
  path: "/administrations",
  seo: {
    title: `${OFFRES.administrations} | LX Studio`,
    description:
      "Rapports rédigés et documents anonymisés par une IA installée sur les serveurs de votre commune, canton ou police. Aucune donnée ne quitte votre réseau.",
    keywords:
      "IA administration publique Suisse, IA police rapports, anonymisation documents IA, IA souveraine administration, IA on-premise Suisse romande",
  },
  hero: {
    eyebrow: "Polices et administrations · Suisse romande",
    title:
      "IA pour polices et administrations : rapports rédigés et documents anonymisés, sur vos serveurs.",
    sub: "Une IA installée sur les serveurs d'une commune, d'un service cantonal ou d'un corps de police rédige les premières versions des rapports à partir de vos notes et anonymise les documents avant transmission. Aucune donnée ne quitte votre réseau : c'est la condition de base pour travailler sous le secret de fonction (art. 320 CP).",
  },
  tasks: {
    eyebrow: "Ce que le système fait",
    title: "Le travail d'écriture, fait avant la relecture.",
    items: [
      {
        title: "Rédaction de rapports",
        text: "À partir de vos notes, procès-verbaux ou formulaires, le système produit une première version structurée selon votre modèle. Vous relisez et signez.",
      },
      {
        title: "Anonymisation",
        text: "Noms, adresses, plaques, numéros : les données personnelles sont repérées et remplacées avant qu'un document soit transmis ou archivé. Les catégories traitées sont fixées avec vous à l'installation.",
      },
      {
        title: "Classement et recherche",
        text: "Les documents sont indexés sur votre serveur pour retrouver un dossier par son contenu, sans qu'aucun index ne quitte vos murs.",
      },
      {
        title: "Journalisation",
        text: "Chaque traitement est journalisé : qui a lancé quoi, sur quel document, à quelle heure. Le format et la durée de conservation des journaux sont fixés avec vous à l'installation.",
      },
    ],
  },
  problem: {
    title: "Vous voulez l'IA. Vous ne pouvez pas y mettre un dossier.",
    blocks: [
      "Vos agents passent des heures à rédiger, reformuler et caviarder des documents.",
      "Les outils d'IA grand public les aideraient, mais aucun dossier ne peut partir sur un serveur étranger.",
      "Alors les rapports attendent, et le travail de fond passe après l'écriture.",
    ],
  },
  difference: {
    title: "Les autres vous vendent un serveur. Moi, je vous livre le rapport rédigé.",
    rows: [
      {
        label: "Ce qu'on installe",
        generic: "Un chat",
        lx: "La rédaction et l'anonymisation, qui tournent seules",
      },
      {
        label: "Qui doit l'utiliser",
        generic: "Vos agents doivent apprendre",
        lx: "Ils relisent, le reste tourne en arrière-plan",
      },
      {
        label: "Comment on mesure",
        generic: "Rien",
        lx: "Les heures d'écriture récupérées chaque mois",
      },
      { label: "Où sont les données", generic: "Souvent dans le cloud", lx: "Sur vos serveurs" },
    ],
  },
  method: {
    title: "On mesure avant d'installer, et on contrôle après.",
    steps: [
      {
        title: "Diagnostic",
        meta: "30 minutes, gratuit",
        text: "On identifie les documents qui coûtent le plus d'heures à produire.",
      },
      {
        title: "Mesure",
        meta: "Avant de signer",
        text: "On chronomètre la rédaction et l'anonymisation sur des dossiers réels, et on chiffre les heures récupérables.",
      },
      {
        title: "Solution",
        meta: "Sur vos serveurs",
        text: "Le système est installé sur votre infrastructure, avec vos modèles de documents, validé avec votre responsable informatique.",
      },
      {
        title: "Contrôle",
        meta: "Chaque mois",
        text: "Un rapport mensuel des heures réellement gagnées. Si l'écart avec la mesure est trop grand, on ajuste.",
      },
    ],
  },
  faq: [
    {
      q: "Où tournent les données ?",
      a: "Sur vos serveurs ou sur une machine installée dans vos locaux. Aucun appel vers un service externe pendant le traitement.",
      dossier: true,
    },
    {
      q: "Qui contrôle les accès ?",
      a: "Vous. Les comptes sont créés et retirés par vous, chaque action est journalisée, et l'intégration à votre annuaire existant est étudiée lors du diagnostic.",
      dossier: true,
    },
    {
      q: "Et le secret de fonction ?",
      a: "Les agents publics sont tenus au secret de fonction (art. 320 CP). Un traitement qui ne fait sortir aucun document de votre réseau est la condition de base pour l'envisager ; l'appréciation finale revient à votre service juridique.",
      dossier: true,
    },
    {
      q: "Le système prend-il des décisions ?",
      a: "Non. Il rédige des premières versions et propose des anonymisations. La décision et la signature restent humaines.",
    },
    {
      q: "Combien ça coûte ?",
      a: "Sur devis après le diagnostic, selon les types de documents et le volume.",
    },
  ],
  form: {
    title:
      "Dites-moi quels documents vous coûtent le plus. Je vous dis en 30 minutes ce que l'IA peut en faire.",
    text: "Réponse sous un jour ouvré. Le diagnostic est gratuit et n'engage à rien.",
  },
  dossier: true,
};
