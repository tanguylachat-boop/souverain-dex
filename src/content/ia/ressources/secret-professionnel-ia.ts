import { card, type Resource } from "../ressources.ts";

export const ARTICLE: Resource = {
  ...card("secret-professionnel-ia"),
  question: "Un professionnel tenu au secret peut-il utiliser l'IA sur ses dossiers ?",
  answer:
    "Oui, à condition que les dossiers ne soient révélés à personne, ce qui exclut en principe les outils en ligne qui lisent les documents sur leurs serveurs. Une IA installée dans le cabinet, qui traite les dossiers sans les communiquer, permet d'utiliser l'IA sans rompre le secret.",
  keyword: "IA secret professionnel",
  blocks: [
    {
      kind: "p",
      text: "Cet article s'adresse aux fiduciaires, aux avocats, aux médecins et à toutes les professions tenues au secret. Il n'est pas un avis juridique : les passages qui citent la loi portent leur source et sont à vérifier avec votre conseil ou votre ordre professionnel.",
    },
    {
      kind: "resume",
      items: [
        "L'article 321 du Code pénal punit la révélation d'un secret confié en raison de la profession, pour les professions qu'il énumère.",
        "Envoyer un dossier à un outil en ligne qui le lit sur ses serveurs est une communication à un tiers.",
        "Une IA installée dans le cabinet, sans transmission à l'extérieur, ne révèle rien à personne.",
        "La validation humaine reste la règle : l'IA propose, le professionnel décide et signe.",
      ],
    },
    { kind: "h2", text: "Ce que dit l'article 321 du Code pénal" },
    {
      kind: "p",
      text: "L'article 321 du Code pénal suisse punit les ecclésiastiques, avocats, défenseurs en justice, notaires, conseils en brevet, contrôleurs astreints au secret professionnel en vertu du code des obligations, médecins, dentistes, chiropraticiens, pharmaciens, sages-femmes, psychologues, infirmiers, physiothérapeutes, ergothérapeutes, diététiciens, optométristes, ostéopathes, ainsi que leurs auxiliaires, qui révèlent un secret à eux confié en vertu de leur profession. La révélation est punie sur plainte, et le secret subsiste après la fin de l'activité.",
    },
    {
      kind: "p",
      text: "Les fiduciaires ne sont pas toutes visées par cet article en tant que telles. Beaucoup sont tenues au secret par leur contrat, par les règles de leur association professionnelle, par le secret d'affaires ou, pour les organes de révision, par le droit de la société anonyme. L'obligation vient alors d'ailleurs, mais la question pratique est la même : un dossier qui sort du cabinet est un dossier révélé.",
    },
    { kind: "h2", text: "Pourquoi un outil en ligne pose problème" },
    {
      kind: "p",
      text: "Un outil d'IA en ligne ne peut lire un document qu'après l'avoir reçu. Le document est donc transmis à l'éditeur, stocké au moins le temps du traitement, et lu par ses systèmes. Que l'éditeur promette de ne pas l'utiliser pour autre chose ne change pas la nature de l'acte : il a reçu le secret.",
    },
    {
      kind: "p",
      text: "Le consentement du client lève le secret, mais il doit être donné en connaissance de cause, pour chaque dossier ou chaque usage. Demander à chaque client de consentir à ce que son dossier soit lu par un éditeur étranger est rarement réaliste, et rarement bon pour la relation.",
    },
    { kind: "h2", text: "Ce qui reste possible" },
    { kind: "h3", text: "Travailler sur des documents sans secret" },
    {
      kind: "p",
      text: "Rédiger un modèle de lettre, résumer une jurisprudence publiée, préparer une check-list : rien de tout cela ne révèle un secret, et les outils en ligne y sont utiles.",
    },
    { kind: "h3", text: "Anonymiser avant d'envoyer" },
    {
      kind: "p",
      text: "Un texte dont on a retiré tout ce qui permet d'identifier le client peut, selon les cas, être traité en ligne. La difficulté est pratique : une facture, un rapport médical ou un contrat sont pleins de détails qui identifient, et l'anonymisation manuelle prend souvent plus de temps que le gain espéré.",
    },
    { kind: "h3", text: "Traiter sur place" },
    {
      kind: "p",
      text: "Une IA installée sur une machine dans le cabinet lit les dossiers là où ils sont, sans les transmettre à qui que ce soit. Personne ne reçoit le secret. C'est la seule configuration qui permet d'automatiser la lecture des pièces comptables, la rédaction de premiers jets ou l'anonymisation elle-même, sans que la question de la révélation se pose.",
    },
    { kind: "h2", text: "Les garde-fous qui comptent, même sur place" },
    {
      kind: "list",
      items: [
        "L'accès à la machine est réservé aux personnes déjà tenues au secret dans le cabinet.",
        "Chaque traitement est journalisé : qui, quand, sur quel dossier.",
        "La maintenance par un prestataire externe se fait sous votre contrôle, pour une intervention datée, sans accès permanent.",
        "L'IA propose et le professionnel valide : la décision reste une décision humaine, signée.",
      ],
    },
    {
      kind: "quote",
      text: "Le secret ne tient pas à la qualité de l'outil. Il tient à qui a vu le dossier.",
    },
    {
      kind: "p",
      text: "C'est le principe du système que j'installe chez les fiduciaires : la saisie des pièces, faite au cabinet, sans qu'un dossier client ne sorte. La page dédiée aux fiduciaires décrit le fonctionnement, et le dossier sécurité détaille chaque mesure pour votre responsable informatique ou votre conseil.",
    },
  ],
  sources: [
    {
      label: "Code pénal suisse, article 321 (violation du secret professionnel), fedlex.admin.ch",
      url: "https://www.fedlex.admin.ch/eli/cc/54/757_781_799/fr#art_321",
    },
    {
      label: "Loi fédérale sur la protection des données (LPD), fedlex.admin.ch",
      url: "https://www.fedlex.admin.ch/eli/cc/2022/491/fr",
    },
  ],
};
