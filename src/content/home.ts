/**
 * La page d'accueil en français, refaite le 27.12.2026 sur la demande de
 * Tanguy : « des promesses très fortes, pas nos fonctionnalités, mais la
 * version que nos clients veulent devenir ». Chaque bloc montre l'entreprise
 * ou la journée que le client obtient ; le « comment » vient après, replié.
 *
 * Les promesses dures (réponse dans l'heure, relance jusqu'à la réponse,
 * garantie 90 jours) sont celles déjà validées pour la mise en ligne du
 * 02.12.2026. Rien n'est inventé : ni chiffre, ni témoignage, ni certification,
 * ni prix. Les espaces insécables s'écrivent \u00a0.
 *
 * Une valeur à `null` ou `false` dans `home` masque la phrase ou le bloc.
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
  garantieActive: true, // false masque le bloc de garantie, la ligne du premier écran et la question FAQ
  // true affiche le prix de l'audit (tableau du bloc 8, question « Combien ça coûte ? »).
  // Non validé par Tanguy pour la mise en ligne du 02.12.2026 (annexe B, point 5).
  prixAuditPublic: false,
  photoFondateur: true, // public/visuels/fondateur-portrait.webp, le portrait choisi par Tanguy le 28.12.2026, fond gris retiré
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

/**
 * Bloc 1 : le premier écran. Le titre est écrit en lignes pour que « 10 »
 * (éclatant) et « 50 » (éteint) portent la promesse à eux seuls.
 */
export type Segment = { text: string; tone?: "vif" | "eteint" };

export const HERO: {
  label: string;
  title: ReadonlyArray<ReadonlyArray<Segment>>;
  sub: string;
  primary: string;

  promise: string;
} = {
  label: "Agents IA pour PME romandes",
  title: [
    [{ text: "Vous êtes " }, { text: "10", tone: "vif" }, { text: "." }],
    [{ text: "Passez devant" }],
    [{ text: "ceux qui sont " }, { text: "50", tone: "eteint" }, { text: "." }],
  ],
  sub: "Devenez l'entreprise qui répond la première, qui n'oublie aucune offre et qui vous laisse rentrer à 17\u00a0heures.",
  primary: "Réserver mon diagnostic offert",
  promise: "Rentable en 90\u00a0jours, ou nous travaillons sans être payés.",
};

/**
 * Le bandeau des clients, au bas du premier écran (demande de Tanguy du
 * 02.12.2026). Un logo quand le client en a fourni un, sinon son nom. Les
 * logos sont passés en blanc, d'une seule couleur, sauf (`color`) ceux du
 * groupe Facchinetti (le logo officiel complet, avec BMW, MINI et BMW
 * Motorrad) et de Taxi D'Andrea, gardés en couleurs à la demande de Tanguy.
 * La liste vient des notes clients et des sites clients hébergés sur Vercel ;
 * l'accord écrit de chaque client reste à obtenir. Largeur et hauteur : la
 * taille affichée, réglée à l'oeil pour que chaque logo pèse autant que les autres.
 */
export const CLIENTS = {
  label: "Ils nous ont confié un projet",
  items: [
    {
      name: "Groupe Facchinetti",
      logo: { file: "groupe-facchinetti.webp", width: 178, height: 43, color: true },
    },
    { name: "Richoz Sanitaire", logo: { file: "richoz-sanitaire.webp", width: 123, height: 35 } },
    { name: "Oasis Drink" },
    { name: "MACC Clean", logo: { file: "macc-clean.webp", width: 64, height: 44 } },
    { name: "Le 31", logo: { file: "le-31.webp", width: 40, height: 52 } },
    { name: "Jura Concierge" },
    { name: "11 Football Performance" },
    {
      name: "Taxi D'Andrea",
      logo: { file: "taxi-dandrea.webp", width: 40, height: 40, color: true },
    },
  ],
} as const;

/**
 * Bloc 2 : la journée du client, ce soir puis 90 jours après. C'est la
 * version de lui-même qu'il veut devenir. Les réponses et les relances partent
 * seules si le client l'a choisi (bloc 7) ; une offre attend son accord.
 * Images d'illustration (IA), sans visage du personnage principal.
 */
export const JOURNEE = {
  title: "Votre journée, ce soir et 90\u00a0jours après",
  note: "90\u00a0jours comptés depuis la mise en service. Images d'illustration.",
  steps: [
    {
      id: "soir",
      when: "Ce soir",
      time: "21:40",
      title: "Vous faites encore des offres à la table de la cuisine.",
      text: "Trois clients attendent une réponse. Demain, l'un d'eux aura signé ailleurs.",
      alt: "La nuit, un homme vu de dos travaille seul à la table de sa cuisine, entre des classeurs et un ordinateur portable. Son repas est resté dans l'assiette.",
    },
    {
      id: "matin",
      when: "90\u00a0jours après",
      time: "07:12",
      title: "Le travail est déjà fait.",
      text: "Les demandes de la nuit ont leur réponse. Vos offres n'attendent plus que votre accord. Le café est encore chaud.",
      alt: "Le même homme, vu de dos, une tasse fumante à la main, regarde le soleil se lever sur les collines du Jura depuis son balcon.",
    },
    {
      id: "signature",
      when: "90\u00a0jours après",
      time: "10:30",
      title: "Votre offre est arrivée la première. Le client signe.",
      text: "Préparée à partir de vos anciennes offres, avec vos prix. Vos concurrents, eux, cherchent encore le dossier.",
      alt: "Une poignée de main devant l'entrée d'une maison en bois rénovée, en plein soleil.",
    },
    {
      id: "retour",
      when: "90\u00a0jours après",
      time: "17:00",
      title: "Vous rentrez.",
      text: "Les relances partent, les factures suivent, les retards de paiement sont rappelés. Sans vous.",
      alt: "En fin de journée, l'homme remonte le chemin de sa maison. Un enfant en pull rouge court vers lui, les bras ouverts.",
    },
    {
      id: "samedi",
      when: "90\u00a0jours après",
      time: "Samedi",
      title: "Personne ne vous appelle.",
      text: "Ce que sait votre entreprise n'est plus seulement dans votre tête. Votre équipe trouve la réponse toute seule.",
      alt: "Un samedi clair sur une crête du Jura, l'homme et un enfant marchent main dans la main, vus de dos.",
    },
  ],
} as const;

/**
 * Bloc 3 : « Vous devenez l'entreprise... », une phrase que chaque carte
 * termine. Les trois chiffres et leurs sources ont été vérifiés le 30.11.2026 :
 * AXA (communiqué du 09.07.2026, 41 %) et SECO (communiqué du 31.03.2026, plus
 * de 60 % en 2022) sur la page liée ; HBR (mars 2011, 42 entreprises
 * américaines) par des reprises publiques, l'article étant réservé aux abonnés.
 */
export const DEVENIR = {
  title: "Vous devenez l'entreprise",
  lede: "LX Studio installe des agents dans chaque service de votre PME. Ils répondent, relancent, préparent vos offres et facturent, parce qu'ils connaissent tous vos dossiers.",
  cards: [
    {
      objet: "carte-bulle",
      title: "qui répond la première.",
      text: "Chaque demande reçoit sa réponse dans l'heure. Chez vos concurrents, elle attend lundi.",
      stat: {
        figure: "7\u00a0fois",
        text: "plus de chances de qualifier une demande quand on y répond dans l'heure plutôt qu'une heure plus tard.",
        source: "Harvard Business Review, 2011, étude menée aux États-Unis",
        href: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads",
      },
    },
    {
      objet: "carte-coche",
      title: "qui n'oublie plus rien.",
      text: "Chaque offre est relancée jusqu'à la réponse. Chaque facture en retard est rappelée. Votre argent rentre.",
      stat: {
        figure: "Plus de 60\u00a0%",
        text: "des entreprises suisses jugent leur charge administrative élevée ou plutôt élevée.",
        source: "SECO, baromètre de la bureaucratie 2022",
        href: "https://www.admin.ch/fr/newnsb/lqdJeTQKen33tEA0OcvsR",
      },
    },
    {
      objet: "carte-barres",
      title: "qui grandit sans recruter.",
      text: "Plus de clients, la même équipe. Vos gens retrouvent leur métier, la paperasse se fait toute seule.",
      stat: {
        figure: "41\u00a0%",
        text: "des PME suisses citent la pénurie de main-d'oeuvre comme leur principal défi.",
        source: "AXA, étude sur le marché de l'emploi des PME, 2026",
        href: "https://www.axa.ch/fr/aproposdaxa/medias/communiques-presse/derniers-communiques-presse/2026/20260709-etude-marche-emploi-pme-2026.html",
      },
    },
    {
      objet: "carte-interrupteur",
      title: "qui tourne sans vous.",
      text: "Imaginez un apprenti qui connaît chaque client, chaque offre et chaque procédure de la maison. Et qui ne part jamais.",
    },
  ],
} as const;

/**
 * L'architecture, repliée sous la méthode depuis le 27.12.2026 (la page
 * parle d'abord de ce que le client devient ; demande de Tanguy du 02.12.2026 : « montrer
 * l'architecture gagnante, comment le système connaît vraiment l'entreprise »).
 * Le schéma suit la vision validée du 18.11.2026 (connecteurs qui lisent et
 * agissent, mémoire d'entreprise, orchestrateur, agents spécialisés,
 * validation humaine, sécurité et permissions). Les textes des agents Vente,
 * Bureau, Communication et Direction sont ceux du brief ; l'agent d'audit
 * reprend le contrôle mensuel de la méthode (bloc 8). Aucun nom de logiciel :
 * des familles d'outils.
 */
export const SERVICES = {
  open: "Pour les curieux : le système en entier",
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
} as const;

/**
 * Bloc 5 : la preuve. Le premier cas en grand, avec les vrais écrans du
 * système (version de démonstration, données fictives), puis les autres en
 * cartes : avant, après, et le « comment » replié. Cas validés par Tanguy le
 * 02.12.2026 ; cas du salon corrigé le 30.11.2026 d'après son bilan.
 */
export const PREUVE = {
  label: "Ce qui tourne déjà",
  title: "D'autres sont déjà passés devant.",
  before: "Avant",
  after: "Après",
  how: "Comment on l'a fait",
  main: {
    tag: "Chauffage et sanitaire, Suisse romande",
    title: "De la demande de la régie à la facture, sans ressaisie.",
    before:
      "Chaque demande d'intervention était lue, recopiée, planifiée, puis facturée à la main.",
    after:
      "Une demande reçue devient une intervention planifiée et une facture prête, sans qu'une ligne soit recopiée.",
    how: "Un agent lit chaque demande, en extrait l'adresse, le contact et la nature de la panne, propose le créneau dans l'agenda, génère le bon de travail et prépare la facture dans Bexio.",
    flow: ["Demande reçue", "Intervention planifiée", "Facture prête"],
    caption: "Écrans de démonstration, données fictives.",
    laptopAlt:
      "Le planning du système : la journée de huit techniciens, chaque intervention dans sa couleur.",
    phoneAlt:
      "L'application du technicien sur son téléphone : ses interventions du jour, avec l'adresse et le contact.",
  },
  items: [
    {
      tag: "Installateur sanitaire",
      place: "Genève",
      title: "Le bureau et les techniciens travaillent sur le même écran.",
      before: "Les interventions passaient du bureau aux techniciens par téléphone et sur papier.",
      after:
        "Le technicien clôt son intervention sur place, et le bureau a le rapport et la facture sans attendre son retour.",
      how: "Une application mobile pour les techniciens, un tableau des interventions pour le bureau, des notifications dans les deux sens, les rapports en PDF et la facturation reliée à Bexio.",
      visual: {
        file: "cas-techniciens.webp",
        alt: "Un installateur, téléphone en main, dans une salle de bain haut de gamme qu'il vient de terminer, sa caisse à outils posée sur une bâche.",
      },
    },
    {
      tag: "Distributeur de boissons",
      place: "Suisse romande",
      title: "Les commandes arrivent complètes, sans téléphone.",
      before: "Les commandes des clients étaient prises une à une, à la main.",
      after: "Les clients commandent eux-mêmes, et chaque commande arrive au bon format.",
      how: "Un système de commande sur mesure, relié à la préparation et au suivi.",
      visual: {
        file: "cas-boissons.webp",
        alt: "Dans un entrepôt de boissons sous une charpente en bois, des commandes prêtes sur palettes, filmées, alignées jusqu'au quai où attend un camion.",
      },
    },
    {
      tag: "Concession automobile",
      place: "Jura",
      title: "Chaque visiteur du stand devient un contact exploitable.",
      before:
        "Sur un salon, les contacts étaient notés à la main et une partie se perdait avant le suivi.",
      after:
        "À la fin du salon, les vendeurs ont la liste des contacts et le véhicule qui intéressait chacun.",
      how: "Un code QR sur les affiches et sur les voitures exposées, qui ouvre la fiche du modèle et enregistre le contact du visiteur.",
      visual: {
        file: "cas-automobile.webp",
        alt: "Sur un stand de salon, une berline électrique bleu nuit sans logo et, au premier plan, un socle blanc qui porte un code QR.",
      },
    },
    {
      tag: "Chez nous",
      place: "Bassecourt",
      title: "Notre propre entreprise tourne avec ces agents.",
      before:
        "Une petite structure, avec la prospection, les offres, la facturation et la communication à assurer en parallèle des projets clients.",
      after:
        "Chaque matin, les messages de prospection, les réponses et le contenu du jour sont prêts à être validés.",
      how: "Un agent par fonction : prospection, tri des e-mails et préparation des réponses, devis, factures, relances, contenus. Tous s'appuient sur une mémoire d'entreprise qui contient nos procédures, nos modèles et l'historique de chaque dossier.",
    },
  ],
  /** Sous les cartes : leurs photos sont générées, comme celles de la journée. */
  itemsCaption: "Images d'illustration.",
  note: "En cours : déploiement dans un cabinet fiduciaire romand pour le traitement des pièces comptables.",
  noteLink: { label: "Voir pour les fiduciaires →", to: "/fiduciaires" },
} as const;

/** Bloc 6 : la méthode, quatre étapes et le prix de l'audit. */
export const METHODE = {
  label: "La méthode",
  title: "Quatre étapes. La première est offerte.",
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

/** Bloc 4 : la garantie, la promesse la plus forte du site. Texte validé le 02.12.2026. */
export const GARANTIE = {
  figure: "90",
  unit: "jours",
  title: "Rentable en 90\u00a0jours. Sinon, nous travaillons sans être payés.",
  text: "Si, 90\u00a0jours après la mise en service, le système ne vous a pas rapporté plus qu'il ne vous a coûté, nous suspendons le mensuel et continuons à travailler jusqu'à ce que ce soit le cas. Le calcul se fait sur les chiffres de l'audit.",
  /** La ligne de capacité : chaque phrase n'apparaît que si sa valeur est renseignée dans `home`. */
  capacity: (count: number) =>
    `Nous installons ${count} ${count === 1 ? "entreprise" : "entreprises"} par mois.`,
  nextSlot: (when: string) => `Prochaine place : ${when}.`,
  cta: "Réserver mon diagnostic offert",
} as const;

/** Bloc 7 : ce qui ne change pas, les trois peurs levées (données, décision, dépendance). */
export const CONSTANTES = {
  title: "Ce qui ne changera jamais.",
  items: [
    {
      icon: "donnees",
      title: "Vos données restent en Suisse.",
      text: "Sur votre serveur ou dans un datacenter suisse. Aucun dossier n'est envoyé à un service en ligne grand public.",
    },
    {
      icon: "decision",
      title: "La décision vous appartient.",
      text: "Vous choisissez ce qui part seul et ce qui attend votre accord. La relation client reste la vôtre.",
    },
    {
      icon: "propriete",
      title: "Le système aussi.",
      text: "Le code et la documentation vous sont remis. Vous n'êtes l'otage de personne, même pas de nous.",
    },
  ],
  link: { label: "Lire le dossier sécurité →", to: "/securite" },
  visual: {
    file: "securite.webp",
    alt: "Un serveur et un commutateur réseau rangés dans un meuble en chêne, dans un bureau qui donne sur les Alpes et un lac.",
  },
} as const;

/** Bloc 8 : le fondateur. La photo n'apparaît que si `home.photoFondateur` vaut true et que le fichier est livré. */
export const FONDATEUR = {
  label: "Qui répond de l'installation",
  title: "Vous parlez à celui qui installe.",
  text: "Tanguy Lachat, fondateur de LX Studio, à Bassecourt dans le Jura. Il conduit chaque audit et reste votre interlocuteur après la mise en service.",
  call: "Appeler Tanguy",
  visual: {
    file: "fondateur-portrait.webp",
    alt: "Tanguy Lachat, fondateur de LX Studio, en veste bleu nuit et chemise blanche.",
  },
} as const;

/**
 * Bloc 9 : questions fréquentes. Les quatre nouvelles en tête, puis les
 * questions gardées de l'ancienne page (matériel, connexion, outils,
 * disparition de LX Studio). La question marquée `garantie` disparaît avec
 * `home.garantieActive: false`, celle marquée `prix` avec
 * `home.prixAuditPublic: false`. Ces réponses alimentent aussi le FAQPage.
 */
export const FAQ = {
  title: "Ce qu'on nous demande avant de signer.",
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
      a: "D'aucun si vous choisissez un datacenter suisse. Pour une installation chez vous : une prise, un accès à votre réseau et un emplacement de la taille d'un livre. La machine est alors fournie et installée avec le système : un Mac mini Apple (puce M4 Pro, 64 Go de mémoire unifiée), dont le prix figure dans le devis.",
    },
    {
      q: "Faut-il une connexion internet ?",
      a: "Pas pour traiter vos documents quand la machine est chez vous : la connexion sert alors aux mises à jour, planifiées avec vous, et au suivi à distance si vous l'autorisez. Avec un datacenter suisse, oui.",
    },
    {
      q: "Ça fonctionne avec Bexio, Abacus ou ma messagerie ?",
      a: "Bexio : oui, un système connecté à Bexio tourne déjà chez un client. Abacus et les messageries courantes (Microsoft 365, Google Workspace, Infomaniak) : l'état du connecteur est précisé lors du diagnostic, selon votre outil et sa version.",
    },
    {
      q: "Que se passe-t-il si LX Studio disparaît ?",
      a: "Le système vous reste, et la machine aussi si elle est chez vous. Le code et la documentation vous sont remis à l'installation, et un autre prestataire peut reprendre la maintenance.",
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
 * Bloc 10 : l'appel final. Il ouvre la réservation, le téléphone et
 * l'e-mail ; le formulaire n'est plus ici (il reste sur les pages métier,
 * et seulement quand l'envoi d'e-mails est configuré).
 */
export const FINAL = {
  title: ["Dans 90\u00a0jours, vous serez toujours\u00a010.", "Mais plus la même entreprise."],
  sub: "30\u00a0minutes pour voir où vous perdez le plus, et ce qu'un agent peut y faire. Offert, sans engagement.",
  primary: "Réserver mon diagnostic offert",
  or: "ou directement",
  /** Le départ des 90 jours, le même que dans la garantie. */
  note: "90\u00a0jours comptés depuis la mise en service.",
  badge: "LX Studio · Bassecourt · Jura · Suisse romande · ",
} as const;

/** La barre d'action collée en bas de l'écran, sur téléphone seulement. */
export const BARRE = {
  primary: "Diagnostic offert",
  call: "Appeler LX Studio",
} as const;
