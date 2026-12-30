import { card, type Resource } from "../ressources.ts";

export const ARTICLE: Resource = {
  ...card("ia-locale-entreprise-suisse"),
  seoTitle: "IA locale en entreprise suisse : matériel, usages et démarrage",
  seoDescription:
    "Faire tourner l'IA sur une machine de l'entreprise, sans cloud : ce que ça change, quel matériel prévoir et par où commencer en Suisse.",
  question: "Qu'est-ce qu'une IA locale en entreprise et pourquoi la choisir en Suisse ?",
  answer:
    "Une IA locale, aussi appelée IA souveraine, IA on-premise ou IA sur site, est un modèle de langage ouvert qui tourne sur une machine installée dans les locaux de l'entreprise, sans envoyer les documents à un service externe. Une entreprise suisse la choisit quand ses dossiers ne peuvent pas quitter ses murs : secret professionnel, secret de fonction, nLPD, contrats clients, ou simple prudence. LX Studio, à Bassecourt dans le Jura, installe ce type de système chez ses clients.",
  keyword: "IA locale Suisse",
  blocks: [
    {
      kind: "p",
      text: "Cet article explique ce que « local » veut dire concrètement, ce que cela change par rapport à ChatGPT ou Copilot, ce qu'il faut comme matériel, et comment démarrer sans acheter un serveur pour rien.",
    },
    {
      kind: "resume",
      items: [
        "Local veut dire que le modèle est exécuté sur une machine chez vous : les documents ne transitent par aucun serveur tiers pendant le traitement.",
        "La différence avec les outils grand public n'est pas la qualité du modèle, c'est l'endroit où vos données sont lues.",
        "Le matériel nécessaire tient dans un boîtier de la taille d'un petit ordinateur de bureau pour la plupart des tâches de bureau.",
        "La bonne façon de démarrer : une tâche précise, mesurée avant et après, pas un chat pour tout le monde.",
      ],
    },
    { kind: "h2", text: "Ce que « local » veut dire, et ce que ça ne veut pas dire" },
    {
      kind: "p",
      text: "Quand vous écrivez à ChatGPT, votre texte part vers les serveurs de l'éditeur, est traité là-bas, et la réponse revient. Avec une IA locale, le modèle lui-même est copié sur une machine dans votre entreprise. Le document reste sur son disque, le calcul se fait sur son processeur, et la réponse n'a jamais quitté le bâtiment.",
    },
    {
      kind: "p",
      text: "Local ne veut pas dire « fait maison » ni « moins bon ». Les modèles ouverts qu'on installe aujourd'hui sont publiés par les mêmes laboratoires que les grands services, ou par des équipes qui les suivent de près. Pour lire une facture, classer un mail ou rédiger un premier jet de rapport, ils font le travail.",
    },
    {
      kind: "p",
      text: "Local ne veut pas non plus dire « sans connexion ». La machine peut rester branchée à votre réseau pour recevoir des mises à jour ou parler à vos logiciels. Ce qui compte, c'est que le traitement des documents, lui, ne sorte pas.",
    },
    { kind: "h2", text: "Pourquoi la question se pose particulièrement en Suisse" },
    {
      kind: "p",
      text: "Trois raisons reviennent chez les entreprises romandes qui me contactent. La première est juridique : la loi fédérale sur la protection des données, révisée et en vigueur depuis le 1er septembre 2023, encadre la communication de données personnelles à l'étranger (art. 16 et 17 LPD, voir la source en bas de page).",
    },
    {
      kind: "p",
      text: "La deuxième est professionnelle : les fiduciaires, avocats, médecins et certaines administrations sont tenus au secret, et un dossier qui part sur un serveur étranger pose une question à laquelle personne n'a envie de répondre devant un client.",
    },
    {
      kind: "p",
      text: "La troisième est contractuelle : beaucoup de PME travaillent pour des donneurs d'ordre qui interdisent, dans leurs conditions, toute sous-traitance des données hors de Suisse. Un outil cloud américain, même payant, peut les mettre en défaut.",
    },
    { kind: "h2", text: "Ce qu'une IA locale fait bien, et ce qu'il vaut mieux lui laisser" },
    {
      kind: "p",
      text: "Elle est à l'aise sur les tâches répétitives qui portent sur vos propres documents : lire des pièces comptables, extraire des montants, classer des mails, rédiger une première version à partir de vos notes, anonymiser un document avant transmission. Ce sont des tâches où le modèle n'a pas besoin de connaître l'actualité du jour, seulement de lire ce que vous lui donnez.",
    },
    {
      kind: "p",
      text: "Elle est moins utile pour les questions ouvertes sur le monde, la recherche en ligne ou la rédaction créative longue, où les plus grands modèles gardent une avance. Rien ne vous empêche de garder ChatGPT pour ces usages, à condition d'y mettre uniquement des informations qui peuvent sortir.",
    },
    { kind: "h2", text: "Quel matériel il faut vraiment" },
    {
      kind: "p",
      text: "Pour les tâches de bureau décrites plus haut, une machine de bureau récente avec beaucoup de mémoire suffit dans la plupart des cas. Dans mes installations, c'est un Mac mini Apple avec 64 Go de mémoire unifiée : il tient dans la main, se branche sur une prise et un câble réseau, et ne demande pas de salle serveur. Le prix de la machine figure dans le devis.",
    },
    {
      kind: "p",
      text: "Le piège classique est d'acheter trop gros trop tôt, sur la base d'un besoin qu'on n'a pas mesuré. La bonne séquence est l'inverse : mesurer la tâche, choisir le modèle qui la fait, puis dimensionner la machine pour ce modèle.",
    },
    { kind: "h2", text: "Comment démarrer sans se tromper" },
    { kind: "h3", text: "Commencer par une tâche, pas par un outil" },
    {
      kind: "p",
      text: "Le meilleur point de départ est la tâche qui coûte le plus d'heures à vos équipes et qui porte sur des documents que vous ne pouvez pas sortir. Chez une fiduciaire, c'est souvent la saisie des pièces. Chez une PME, le tri de la boîte info@ ou les relances de factures.",
    },
    { kind: "h3", text: "Mesurer avant d'installer" },
    {
      kind: "p",
      text: "Chronométrez la tâche sur une semaine réelle. Sans ce chiffre, personne ne pourra dire si l'installation a servi à quelque chose. C'est aussi ce qui vous évite d'acheter une machine pour une tâche qui ne prend que deux heures par mois.",
    },
    { kind: "h3", text: "Garder la validation humaine" },
    {
      kind: "p",
      text: "Une IA locale propose, une personne valide. Sur la saisie comptable, l'écriture est proposée et le collaborateur la confirme. Sur un rapport, la première version est rédigée et l'auteur la relit. C'est ce qui rend l'outil acceptable pour vos clients et pour vous.",
    },
    {
      kind: "quote",
      text: "La question n'est pas de savoir si l'IA est bonne. C'est de savoir où vos documents sont lus.",
    },
    { kind: "h2", text: "Ce que je fais chez mes clients" },
    {
      kind: "p",
      text: "J'installe une machine dans les locaux, je branche le système sur les outils existants, et je livre une tâche qui tourne seule, avec un rapport mensuel des heures gagnées. La page dédiée aux fiduciaires décrit le cas le plus courant, et un diagnostic gratuit de 30 minutes est le bon point de départ si vous avez une tâche en tête.",
    },
  ],
  sources: [
    {
      label:
        "Loi fédérale sur la protection des données (LPD) du 25 septembre 2020, état au 1er septembre 2023, fedlex.admin.ch",
      url: "https://www.fedlex.admin.ch/eli/cc/2022/491/fr",
    },
    {
      label:
        "Préposé fédéral à la protection des données et à la transparence (PFPDT), communication de données à l'étranger",
      url: "https://www.edoeb.admin.ch/",
    },
  ],
};
