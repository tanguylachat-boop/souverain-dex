import { OFFRES } from "../commun.ts";
import type { Metier } from "../metiers.ts";

export const FIDUCIAIRES: Metier = {
  slug: "fiduciaires",
  path: "/fiduciaires",
  seo: {
    title: `${OFFRES.fiduciaires} | LX Studio`,
    description:
      "Pièces lues et classées, écritures proposées dans Bexio, rapprochement bancaire, relances : vous validez. Dossiers gardés au cabinet ou en Suisse.",
    keywords:
      "intelligence artificielle fiduciaire, IA fiduciaire Suisse, automatisation fiduciaire, outil automatisation fiduciaire, saisie automatique pièces comptables, IA Bexio, IA secret professionnel, IA conforme nLPD",
  },
  hero: {
    eyebrow: "Fiduciaires · Jura et Suisse romande",
    title: "IA pour fiduciaires : vos pièces comptables saisies, vos dossiers gardés en Suisse.",
    sub: "Une IA lit les pièces, les classe, propose les écritures dans Bexio et vous laisse valider. Elle tourne sur une machine du cabinet ou sur un serveur dédié en Suisse, et aucun dossier ne quitte la Suisse. Le produit tourne déjà en pilote dans un cabinet romand.",
  },
  tasks: {
    eyebrow: "Ce que le système fait",
    title: "Les pièces du lundi, traitées avant votre premier café.",
    items: [
      {
        title: "Lecture des pièces",
        text: "Factures fournisseurs, tickets, relevés, factures QR suisses : chaque pièce est lue, ses montants, dates, TVA et références sont extraits sans que la pièce quitte la Suisse.",
      },
      {
        title: "Classement et renommage",
        text: "Chaque pièce est rangée dans le dossier du bon client, renommée selon votre convention, prête pour l'archivage.",
      },
      {
        title: "Saisie dans Bexio",
        text: "L'écriture est proposée dans Bexio avec le compte et le code TVA. Vous validez, vous corrigez, le système apprend de vos corrections. Pour Abacus, Crésus et WinBIZ, l'état du connecteur est précisé lors du diagnostic.",
      },
      {
        title: "Relances et pièces manquantes",
        text: "Le système repère les pièces qui manquent et prépare les relances à vos clients, que vous envoyez en un clic.",
      },
      {
        title: "Tickets photographiés en lot",
        text: "Plusieurs tickets photographiés sur une même page sont séparés en autant d'écritures, et chacune montre la page avec son ticket encadré.",
      },
      {
        title: "Rapprochement bancaire",
        text: "Les mouvements du relevé sont rapprochés des factures. Un virement sans pièce devient une relance de pièce manquante.",
      },
      {
        title: "Journal de chaque validation",
        text: "Chaque écriture proposée, corrigée, validée ou rejetée est tracée avec l'utilisateur et l'heure. Le cabinet garde la piste de chaque décision.",
      },
    ],
  },
  problem: {
    title: "Vous voulez l'IA. Vous ne pouvez pas y mettre les dossiers de vos clients.",
    blocks: [
      "Vos collaborateurs passent des heures à ressaisir des pièces que personne ne lira deux fois.",
      "Les outils d'IA du marché aideraient, mais ils envoient les documents de vos clients sur des serveurs à l'étranger, souvent américains, sans garantie sur ce qu'ils en font.",
      "Alors la saisie reste manuelle, et les bouclements continuent de se faire le soir.",
    ],
  },
  difference: {
    title: "Les autres vous vendent un serveur. Moi, je vous livre les pièces saisies.",
    rows: [
      {
        label: "Ce qu'on installe",
        generic: "Un chat",
        lx: "La saisie des pièces, qui tourne seule",
      },
      {
        label: "Qui doit l'utiliser",
        generic: "Vos collaborateurs doivent apprendre",
        lx: "Ils valident, le reste tourne en arrière-plan",
      },
      {
        label: "Comment on mesure",
        generic: "Rien",
        lx: "Les heures de saisie récupérées chaque mois",
      },
      {
        label: "Où sont les dossiers",
        generic: "Souvent dans le cloud, hors de Suisse",
        lx: "Au cabinet ou sur un serveur dédié en Suisse",
      },
    ],
  },
  legal: {
    eyebrow: "Cadre légal",
    title: "Ce que la loi demande à une fiduciaire qui utilise l'IA.",
    items: [
      {
        title: "Protection des données",
        meta: "Art. 9 LPD",
        text: "Le cabinet reste responsable des données de ses mandants. Il peut en confier le traitement à un prestataire par contrat, si celui-ci ne fait que ce que le cabinet pourrait faire lui-même et garantit leur sécurité.",
      },
      {
        title: "Données hors de Suisse",
        meta: "Art. 16 et 17 LPD",
        text: "Des données personnelles ne partent à l'étranger que vers un pays au niveau de protection adéquat, ou avec des garanties. Le système garde les dossiers en Suisse : la question ne se pose pas.",
      },
      {
        title: "Secret professionnel",
        meta: "Art. 321 CP",
        text: "Le Code pénal punit la révélation d'un secret par certaines professions, dont les réviseurs tenus au secret par le Code des obligations. Pour vos autres mandats, la confidentialité découle du contrat. Dans les deux cas, le risque est d'envoyer des dossiers à un outil en ligne grand public.",
      },
      {
        title: "Conservation des pièces",
        meta: "Art. 958f CO",
        text: "Les livres et les pièces comptables se conservent dix ans, et peuvent l'être sous forme électronique. Chaque écriture proposée reste liée à sa pièce, ce qui facilite ce classement.",
      },
      {
        title: "Cloud Act américain",
        meta: "Loi américaine de 2018",
        text: "Un fournisseur américain peut être obligé de livrer des données à la justice américaine, même stockées en Europe. Un hébergement en Suisse, chez un prestataire suisse, évite cette exposition.",
      },
    ],
    note: "Ces repères résument la loi et ne remplacent pas l'avis de votre conseil. Le dossier sécurité détaille chaque mesure technique.",
  },
  method: {
    title: "On mesure la saisie avant d'installer, et on contrôle après.",
    steps: [
      {
        title: "Diagnostic",
        meta: "30 minutes, gratuit",
        text: "On identifie les mandats et les types de pièces qui coûtent le plus d'heures.",
      },
      {
        title: "Mesure",
        meta: "Avant de signer",
        text: "On chronomètre la saisie sur une semaine réelle et on chiffre les heures récupérables, avant que vous signiez quoi que ce soit.",
      },
      {
        title: "Solution",
        meta: "Installation",
        text: "Le système est installé au cabinet ou sur un serveur dédié en Suisse, branché sur Bexio et sur vos dossiers. Vous validez les écritures sur vos vrais mandats avant la mise en service.",
      },
      {
        title: "Contrôle",
        meta: "Chaque mois",
        text: "Un rapport mensuel des heures réellement gagnées, pendant plusieurs mois. Si l'écart avec la mesure est trop grand, on ajuste.",
      },
    ],
  },
  faq: [
    {
      q: "Les dossiers de mes clients quittent-ils la Suisse ?",
      a: "Non. Le système tourne sur une machine installée au cabinet ou sur un serveur dédié en Suisse, selon votre choix. Aucun document n'est envoyé à un service hors de Suisse.",
      dossier: true,
    },
    {
      q: "Et le secret professionnel ?",
      a: "Les dossiers restent en Suisse, sur une machine du cabinet ou un serveur dédié, sans passer par un outil en ligne grand public. Le dossier sécurité décrit chaque mesure.",
      dossier: true,
    },
    {
      q: "Faut-il changer de logiciel comptable ?",
      a: "Non. Les écritures arrivent dans le logiciel du cabinet : Bexio est branché, et pour Abacus, Crésus et WinBIZ, l'état du connecteur est précisé lors du diagnostic, selon votre version.",
    },
    {
      q: "Mes mandants doivent-ils changer leurs habitudes ?",
      a: "Peu. Ils déposent leurs pièces sur un lien protégé par un code, en PDF ou en photo. Une facture par fichier donne le meilleur résultat, mais une page avec plusieurs tickets fonctionne aussi.",
    },
    {
      q: "Qui valide les écritures ?",
      a: "Vous. Chaque écriture proposée s'affiche à côté de sa pièce, avec son niveau de confiance. Vous la validez, la corrigez ou la rejetez, et chaque décision est tracée.",
    },
    {
      q: "Que fait le système d'une pièce qu'il ne comprend pas ?",
      a: "Il la met de côté avec la raison, et vous la traitez à la main. Rien n'est saisi sans un niveau de confiance suffisant, et vous gardez la validation finale.",
    },
    {
      q: "Travaillez-vous aussi avec des cabinets à Lausanne, Genève ou Neuchâtel ?",
      a: "Oui. LX Studio est basé à Bassecourt, dans le Jura, et travaille avec les fiduciaires de toute la Suisse romande : Jura, Jura bernois, Neuchâtel, Vaud, Genève, Fribourg et Valais. Ailleurs en Suisse, sur demande.",
    },
    {
      q: "Combien ça coûte ?",
      a: "Sur devis après le diagnostic, selon le nombre de mandats et le volume de pièces. Le devis détaille les heures et ce qui est compris.",
    },
  ],
  form: {
    title:
      "Dites-moi combien de pièces vous saisissez par mois. Je vous dis en 30 minutes ce que le cabinet peut récupérer.",
    text: "Réponse sous un jour ouvré. Le diagnostic est gratuit et n'engage à rien.",
  },
  dossier: true,
};
