/**
 * La page d'accueil en français (brief de refonte 2027, section 6). Les
 * textes sont définitifs : ils ne se reformulent pas ici. Les espaces
 * insécables (U+00A0, écrites \u00a0 dans le code) collent un nombre à son unité.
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
  prixAuditPublic: boolean;
  photoFondateur: boolean;
} = {
  capaciteMensuelle: null, // nombre d'installations par mois
  prochainePlace: null, // ex. "février 2027"
  garantieActive: true, // false masque l'encadré de garantie et la question FAQ associée
  // true affiche le prix de l'audit (tableau du bloc 8, question « Combien ça coûte ? »).
  // Non validé par Tanguy pour la mise en ligne du 02.12.2026 (annexe B, point 5).
  prixAuditPublic: false,
  photoFondateur: false, // true affiche public/visuels/fondateur.webp, une vraie photo
};

/**
 * Les balises de la page (brief, section 7). La règle « pas d'IA dans les
 * titres » ne vaut pas pour les balises meta, qui portent les mots-clés. La
 * description du brief finissait par « Jura, Suisse romande. » (179
 * caractères) : raccourcie à 157 pour ne pas être coupée par Google ; la
 * région reste dans le titre et dans les balises geo.
 */
export const SEO = {
  path: "/",
  title: "Agents IA pour PME en Suisse romande, hébergés en Suisse | LX Studio",
  description:
    "LX Studio installe dans chaque service de votre PME des agents IA qui prospectent, répondent, préparent les offres et facturent. Données hébergées en Suisse.",
} as const;

/** Bloc 1 : le premier écran. */
export const HERO = {
  label: "Agents d'entreprise · PME de Suisse romande · Hébergement suisse",
  title: "Vous êtes 10. Faites tourner votre entreprise comme si vous étiez 30.",
  sub: "LX Studio installe dans chaque service de votre PME des agents qui prospectent, répondent, préparent les offres, facturent et relancent. Ils connaissent tous vos dossiers. Vos données restent en Suisse.",
  primary: "Réserver un diagnostic de 30 minutes",
  secondary: "Voir les études de cas →",
  visual: {
    file: "hero.webp",
    alt: "Une personne vue de dos traverse un grand hall de béton et de chêne dans la lumière du matin. Elle projette trois ombres sur le sol.",
  },
} as const;

/**
 * Le bandeau des clients, juste après le premier écran (demande de Tanguy du
 * 02.12.2026). Un logo quand le client en a fourni un, sinon son nom. Les
 * logos sont passés en encre, d'une seule couleur, sauf ceux du groupe
 * Facchinetti (le logo officiel complet, avec BMW, MINI et BMW Motorrad) et
 * de Taxi D'Andrea, gardés tels quels à la demande de Tanguy. La liste vient des notes clients et des sites clients hébergés sur
 * Vercel ; chaque nom attend l'accord du client avant la mise en production.
 * Largeur et hauteur : la taille affichée, réglée à l'oeil pour que chaque
 * logo pèse autant que les autres.
 */
export const CLIENTS = {
  label: "Ils nous ont confié un projet",
  items: [
    {
      name: "Groupe Facchinetti",
      logo: { file: "groupe-facchinetti.webp", width: 178, height: 43 },
    },
    { name: "Richoz Sanitaire", logo: { file: "richoz-sanitaire.webp", width: 123, height: 35 } },
    { name: "Oasis Drink" },
    { name: "MACC Clean", logo: { file: "macc-clean.webp", width: 64, height: 44 } },
    { name: "Le 31", logo: { file: "le-31.webp", width: 40, height: 52 } },
    { name: "Jura Concierge" },
    { name: "11 Football Performance" },
    { name: "Taxi D'Andrea", logo: { file: "taxi-dandrea.webp", width: 40, height: 40 } },
  ],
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

/**
 * Bloc 4 : l'architecture (demande de Tanguy du 02.12.2026 : « montrer
 * l'architecture gagnante, comment le système connaît vraiment l'entreprise »).
 * Le schéma suit la vision validée du 18.11.2026 (connecteurs qui lisent et
 * agissent, mémoire d'entreprise, orchestrateur, agents spécialisés,
 * validation humaine, sécurité et permissions). Les textes des agents Vente,
 * Bureau, Communication et Direction sont ceux du brief ; l'agent d'audit
 * reprend le contrôle mensuel de la méthode (bloc 8). Aucun nom de logiciel :
 * des familles d'outils.
 */
export const SERVICES = {
  num: "02",
  label: "L'architecture",
  title: "Le système qui fait vraiment avancer votre entreprise.",
  lede: "Il se branche sur vos logiciels et apprend ce que sait votre entreprise. Chaque agent fait le travail de son service, et chaque employé garde ses propres accès.",
  architecture: {
    sources: {
      label: "Vos logiciels",
      items: [
        { icon: "erp", name: "ERP" },
        { icon: "compta", name: "Comptabilité" },
        { icon: "crm", name: "CRM" },
        { icon: "mail", name: "Messagerie" },
        { icon: "agenda", name: "Agenda" },
        { icon: "docs", name: "Documents" },
        { icon: "db", name: "Bases de données" },
        { icon: "sheet", name: "Tableurs" },
      ],
      connectors: "Connecteurs : ils lisent et agissent dans vos logiciels",
    },
    core: {
      label: "Le cœur",
      model: "Modèle d'IA hébergé en Suisse",
      memory: "Mémoire d'entreprise",
      memoryTag: "RAG",
      memoryText:
        "Vos documents, vos modèles et l'historique de chaque dossier, indexés pour être retrouvés en quelques secondes.",
      orchestrator: "Orchestrateur : chaque tâche va au bon agent",
    },
    agents: {
      label: "Un agent par service",
    },
    team: {
      label: "Vos équipes",
      text: "Chaque employé a son propre assistant, qui ne voit que ce que son rôle autorise.",
      accessLabel: "Accès",
      people: [
        { role: "Direction", access: "Tout" },
        { role: "Bureau", access: "Offres, factures" },
        { role: "Vente", access: "Clients, offres" },
        { role: "Terrain", access: "Interventions" },
      ],
    },
  },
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
      service: "Direction",
      text: "Il lit l'ensemble de vos données et vous montre chaque mois où vous perdez de l'argent, et où en gagner.",
    },
    {
      service: "Audit",
      text: "Chaque mois, il compare les résultats de chaque agent à la mesure de départ et prépare le rapport.",
    },
  ],
  values: [
    {
      title: "Branché sur l'existant",
      text: "Il se connecte à vos logiciels, à votre ERP et à vos bases de données, sans les remplacer.",
    },
    {
      title: "Une seule mémoire",
      text: "Tout ce que sait votre entreprise au même endroit, retrouvé en quelques secondes.",
    },
    {
      title: "Un agent par service",
      text: "Chaque agent fait le travail de son service, avec vos procédures et vos modèles.",
    },
    {
      title: "Un agent d'audit",
      text: "Chaque mois, les résultats sont comparés à la mesure de départ.",
    },
    {
      title: "Chacun ses accès",
      text: "Chaque employé ne voit que ce que son rôle autorise.",
    },
    {
      title: "Vous gardez la décision",
      text: "Vos employés gardent la décision et la relation client.",
    },
  ],
} as const;

/** Bloc 5 : l'image forte, section sombre. */
export const IMAGE =
  "Imaginez un apprenti qui, en trois semaines, connaît chaque client, chaque offre et chaque procédure de votre entreprise. Et qui ne part jamais.";

/** Bloc 6 : les études de cas. Les deux premières sont dépliées, les suivantes s'ouvrent au clic. */
export const CAS = {
  num: "03",
  label: "Études de cas",
  title: "Ce qui tourne déjà, chez nos clients et chez nous.",
  parts: { situation: "Situation", intervention: "Intervention", resultat: "Résultat" },
  /** Le bouton qui déplie la situation et l'intervention de chaque cas. */
  more: "Situation et intervention",
  items: [
    {
      label: "Chauffage et sanitaire, Suisse romande",
      title: "De la demande de la régie à la facture, sans ressaisie.",
      situation:
        "Les demandes d'intervention arrivent par e-mail de plusieurs régies, chacune avec son format. Chaque demande devait être lue, recopiée, planifiée, puis facturée à la main.",
      intervention:
        "Un agent lit chaque demande, en extrait l'adresse, le contact et la nature de la panne, propose le créneau dans l'agenda, génère le bon de travail et prépare la facture dans Bexio.",
      resultat:
        "Une demande reçue devient une intervention planifiée et une facture prête, sans qu'une ligne soit recopiée.",
      visual: {
        file: "cas-sanitaire.webp",
        alt: "Une chaufferie neuve, avec son ballon d'eau chaude et ses tuyaux en cuivre et en inox alignés sous une fenêtre en bandeau.",
      },
    },
    {
      label: "Installateur sanitaire, Genève",
      title: "Le bureau et les techniciens travaillent sur le même écran.",
      situation:
        "Les interventions étaient réparties entre le bureau et les techniciens par téléphone et sur papier.",
      intervention:
        "Une application mobile pour les techniciens, un tableau des interventions pour le bureau, des notifications dans les deux sens, les rapports en PDF et la facturation reliée à Bexio.",
      resultat:
        "Le technicien clôt son intervention sur place, et le bureau a le rapport et la facture sans attendre son retour.",
      visual: {
        file: "cas-techniciens.webp",
        alt: "Un installateur, téléphone en main, dans une salle de bain haut de gamme qu'il vient de terminer, sa caisse à outils posée sur une bâche.",
      },
    },
    {
      label: "Distributeur de boissons, Suisse romande",
      title: "Les commandes arrivent complètes, sans téléphone.",
      situation: "Les commandes des clients étaient prises une à une, à la main.",
      intervention: "Un système de commande sur mesure, relié à la préparation et au suivi.",
      resultat: "Les clients commandent eux-mêmes, et chaque commande arrive au bon format.",
      visual: {
        file: "cas-boissons.webp",
        alt: "Dans un entrepôt de boissons sous une charpente en bois, des commandes prêtes sur palettes, filmées, alignées jusqu'au quai où attend un camion.",
      },
    },
    {
      label: "Concession automobile, Jura",
      title: "Chaque visiteur du stand devient un contact exploitable.",
      situation:
        "Sur un salon, les contacts étaient notés à la main et une partie se perdait avant le suivi.",
      // Corrigé le 30.11.2026 d'après le bilan du salon (projet LX Salon) : les QR étaient
      // sur les affiches et sur les voitures exposées, et le résultat se compte en contacts.
      intervention:
        "Un code QR sur les affiches et sur les voitures exposées, qui ouvre la fiche du modèle et enregistre le contact du visiteur.",
      resultat:
        "À la fin du salon, les vendeurs ont la liste des contacts et le véhicule qui intéressait chacun.",
      visual: {
        file: "cas-automobile.webp",
        alt: "Sur un stand de salon, une berline électrique bleu nuit sans logo et, au premier plan, un socle blanc qui porte un code QR.",
      },
    },
    {
      label: "Chez nous",
      title: "Notre propre entreprise tourne avec ces agents.",
      situation:
        "Une petite structure, avec la prospection, les offres, la facturation et la communication à assurer en parallèle des projets clients.",
      intervention:
        "Un agent par fonction : prospection, tri des e-mails et préparation des réponses, devis, factures, relances, contenus. Tous s'appuient sur une mémoire d'entreprise qui contient nos procédures, nos modèles et l'historique de chaque dossier.",
      resultat:
        "Chaque matin, les messages de prospection, les réponses et le contenu du jour sont prêts à être validés.",
    },
  ],
  note: "En cours : déploiement dans un cabinet fiduciaire romand, sur site, pour le traitement des pièces comptables.",
  noteLink: { label: "Voir pour les fiduciaires →", to: "/fiduciaires" },
} as const;

/**
 * Bloc 7 : trois chiffres et leurs sources, rien d'autre. Vérifiés le
 * 30.11.2026 : AXA (communiqué du 09.07.2026, 41 %) et SECO (communiqué du
 * 31.03.2026, plus de 60 % en 2022) sur la page liée ; HBR (mars 2011,
 * « nearly seven times as likely to qualify the lead », 42 entreprises
 * américaines) par des reprises publiques, l'article étant réservé aux
 * abonnés (voir REFONTE.md).
 */
export const CHIFFRES = {
  num: "04",
  label: "Le contexte",
  title: "Trois chiffres qui expliquent pourquoi cela ne peut plus attendre.",
  items: [
    {
      figure: "41\u00a0%",
      text: "des PME suisses citent la pénurie de main-d'oeuvre comme leur principal défi.",
      source: "AXA, étude sur le marché de l'emploi des PME, 2026",
      href: "https://www.axa.ch/fr/aproposdaxa/medias/communiques-presse/derniers-communiques-presse/2026/20260709-etude-marche-emploi-pme-2026.html",
    },
    {
      figure: "Plus de 60\u00a0%",
      text: "des entreprises suisses jugent leur charge administrative élevée ou plutôt élevée.",
      source: "SECO, baromètre de la bureaucratie 2022",
      href: "https://www.admin.ch/fr/newnsb/lqdJeTQKen33tEA0OcvsR",
    },
    {
      figure: "7\u00a0fois",
      text: "plus de chances de qualifier une demande quand on y répond dans l'heure plutôt qu'une heure plus tard.",
      source: "Harvard Business Review, 2011, étude menée aux États-Unis",
      href: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads",
    },
  ],
} as const;

/** Bloc 8 : la méthode, quatre étapes et le prix de l'audit. */
export const METHODE = {
  num: "05",
  label: "La méthode",
  title: "On mesure avant d'installer. On contrôle après.",
  steps: [
    {
      title: "Diagnostic",
      text: "30 minutes, offert. On identifie les services où vous perdez le plus.",
    },
    {
      title: "Audit",
      text: "On passe vos process au crible et on chiffre ce que chaque agent rapporte. Vous recevez un rapport, que vous signiez ensuite ou non.",
    },
    {
      title: "Installation et formation",
      text: "Les agents sont branchés sur vos outils : Bexio, messagerie, agenda, dossiers. Votre équipe est formée sur ses propres cas.",
    },
    {
      title: "Contrôle mensuel",
      text: "Chaque mois, un rapport compare les résultats à la mesure de départ.",
    },
  ],
  prices: {
    caption: "Prix de l'audit selon la taille de l'entreprise",
    head: ["Taille de l'entreprise", "Audit"],
    rows: [
      ["Jusqu'à 10 personnes", "CHF\u00a01'500"],
      ["De 11 à 50 personnes", "CHF\u00a03'500"],
      ["Plus de 50 personnes", "CHF\u00a07'500"],
    ],
  },
} as const;

/** Bloc 9 : l'offre et la garantie, section sombre. */
export const ENGAGEMENT = {
  num: "06",
  label: "L'engagement",
  title: "Si ça ne rapporte pas plus que ça ne coûte, nous travaillons sans être payés.",
  includedTitle: "Ce qui est compris",
  included: [
    "L'audit complet de vos process",
    "Un agent par service, configuré sur vos procédures",
    "La mémoire d'entreprise : vos documents, modèles et historiques, triés et structurés",
    "Le branchement sur vos outils existants",
    "La formation de votre équipe",
    "Un rapport de résultats chaque mois",
    "L'hébergement en Suisse, chez vous ou en datacenter suisse",
    "Le code et la documentation, qui vous appartiennent",
  ],
  guarantee: {
    title: "Garantie 90 jours",
    text: "Si, 90 jours après la mise en service, le système ne vous a pas rapporté plus qu'il ne vous a coûté, nous suspendons le mensuel et continuons à travailler jusqu'à ce que ce soit le cas. Le calcul se fait sur les chiffres de l'audit.",
  },
  /** La ligne de capacité : chaque phrase n'apparaît que si sa valeur est renseignée dans `home`. */
  capacity: (count: number) =>
    `Nous installons ${count} ${count === 1 ? "entreprise" : "entreprises"} par mois.`,
  nextSlot: (when: string) => `Prochaine place : ${when}.`,
  cta: "Réserver un diagnostic de 30 minutes",
} as const;

/** Bloc 10 : la sécurité. Seul bloc de la home où le mot « IA » apparaît dans le texte courant. */
export const SECURITE = {
  num: "07",
  label: "Sécurité",
  title: "Vos données restent en Suisse. Chez vous, si vous le voulez.",
  text: "Chaque entreprise a sa propre IA, isolée des autres. Elle tourne sur votre serveur ou dans un datacenter suisse, selon votre taille et vos obligations. Aucun dossier n'est envoyé à un service en ligne grand public.",
  rows: [
    {
      title: "Sur site",
      text: "Une machine dans vos locaux. Rien ne sort du bâtiment. C'est la configuration des métiers soumis au secret professionnel.",
    },
    {
      title: "Datacenter suisse",
      text: "Un serveur dédié, hébergé en Suisse, pour les entreprises qui ne veulent pas de matériel chez elles.",
    },
    {
      title: "Conçu pour la nLPD",
      text: "Les mesures sont détaillées dans le dossier sécurité.",
    },
  ],
  link: { label: "Lire le dossier sécurité →", to: "/securite" },
  visual: {
    file: "securite.webp",
    alt: "Un serveur et un commutateur réseau rangés dans un meuble en chêne, dans un bureau qui donne sur les Alpes et un lac.",
  },
} as const;

/** Bloc 11 : le fondateur. La photo n'apparaît que si `home.photoFondateur` vaut true et que le fichier est livré. */
export const FONDATEUR = {
  num: "08",
  label: "Qui répond de l'installation",
  text: "Tanguy Lachat, fondateur de LX Studio, à Bassecourt dans le Jura. Il conduit chaque audit et reste votre interlocuteur après la mise en service.",
  visual: {
    file: "fondateur.webp",
    alt: "Tanguy Lachat, fondateur de LX Studio.",
  },
} as const;

/**
 * Bloc 12 : questions fréquentes. Les quatre nouvelles en tête, puis les
 * questions gardées de l'ancienne page (matériel, connexion, outils,
 * disparition de LX Studio). La question marquée `garantie` disparaît avec
 * `home.garantieActive: false`, celle marquée `prix` avec
 * `home.prixAuditPublic: false`. Ces réponses alimentent aussi le FAQPage.
 */
export const FAQ = {
  num: "09",
  label: "Questions fréquentes",
  entries: [
    {
      q: "Est-ce que ça remplace mes employés ?",
      a: "Non. Les agents prennent ce qui ralentit votre équipe : la ressaisie, les relances, la recherche d'informations. Vos employés gardent la décision et la relation client.",
    },
    {
      q: "Et si ça ne marche pas chez nous ?",
      a: "L'audit chiffre le gain attendu avant que vous signiez. Si, 90 jours après la mise en service, le système n'a pas rapporté plus qu'il n'a coûté, nous suspendons le mensuel et continuons à travailler.",
      garantie: true,
    },
    {
      q: "Combien ça coûte ?",
      prix: true,
      a: "L'audit coûte de CHF\u00a01'500 à CHF\u00a07'500 selon la taille de l'entreprise. L'installation et le mensuel sont chiffrés dans le rapport d'audit, selon le nombre de collaborateurs et le gain mesuré.",
    },
    {
      q: "Quelle différence avec ChatGPT ou Copilot ?",
      a: "Ce sont des outils que chaque employé doit apprendre à utiliser, hébergés chez leur éditeur. Nos agents connaissent votre entreprise, font le travail sans qu'on leur demande, et tournent en Suisse.",
    },
    {
      q: "De quel matériel ai-je besoin ?",
      a: "D'une prise, d'un accès à votre réseau et d'un emplacement de la taille d'un livre. La machine est fournie et installée avec le système : un Mac mini Apple (puce M4 Pro, 64 Go de mémoire unifiée), dont le prix figure dans le devis.",
    },
    {
      q: "Faut-il une connexion internet ?",
      a: "Pas pour traiter vos documents. Une connexion sert aux mises à jour, planifiées avec vous, et au suivi à distance si vous l'autorisez.",
    },
    {
      q: "Ça fonctionne avec Bexio, Abacus ou ma messagerie ?",
      a: "Bexio : oui, un système connecté à Bexio tourne déjà chez un client. Abacus et les messageries courantes (Microsoft 365, Google Workspace, Infomaniak) : l'état du connecteur est précisé lors du diagnostic, selon votre outil et sa version.",
    },
    {
      q: "Que se passe-t-il si LX Studio disparaît ?",
      a: "La machine et le système restent chez vous. Le code et la documentation vous sont remis à l'installation, et un autre prestataire peut reprendre la maintenance.",
    },
  ],
} as const;

/** Les questions affichées, et reprises telles quelles dans le FAQPage. */
export function faqEntries(): ReadonlyArray<{ q: string; a: string }> {
  return FAQ.entries.filter(
    (entry) =>
      (home.garantieActive || !("garantie" in entry)) &&
      (home.prixAuditPublic || !("prix" in entry)),
  );
}

/**
 * Bloc 13 : l'appel final et le formulaire. Le formulaire et ses champs
 * restent ceux du site (content/ia/home.ts, FORM) ; seuls le libellé du
 * dernier champ et les messages, passés au « nous », sont propres à
 * l'accueil. Le texte de consentement n'est pas touché.
 */
export const DIAGNOSTIC = {
  num: "10",
  label: "Diagnostic",
  title:
    "Dites-nous où vous perdez le plus. Nous vous disons en 30 minutes ce qu'un agent peut y faire.",
  sub: "Réponse sous un jour ouvré. Le diagnostic est offert et n'engage à rien.",
  form: {
    taskLabel: "Le service qui vous coûte le plus de temps",
    successText:
      "Nous vous répondons sous un jour ouvré. Pour aller plus vite, vous pouvez réserver directement un créneau de 30 minutes.",
    error:
      "L'envoi n'a pas abouti. Écrivez-nous directement à contact@lxstudio.ch ou appelez le 078 703 88 00.",
    taskError: "Décrivez le service en quelques mots.",
  },
} as const;
