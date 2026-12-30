import { card, type Resource } from "../ressources.ts";

export const ARTICLE: Resource = {
  ...card("combien-coute-une-automatisation-ia-pme-suisse"),
  seoTitle: "Automatisation IA pour PME suisse : combien ça coûte",
  seoDescription:
    "Entre 2'000 et 10'000 CHF par projet en Suisse romande : ce que ces prix couvrent, et les trois lignes à vérifier dans un devis avant de signer.",
  question: "Combien coûte un projet d'automatisation IA pour une PME en Suisse ?",
  answer:
    "Les prestataires suisses romands annoncent en général entre 2'000 et 10'000 CHF pour la mise en place d'un projet, avec un suivi mensuel facultatif (fourchettes relevées en septembre 2026 sur les sites publics du marché). Cette fourchette ne veut rien dire tant que le périmètre n'est pas défini : le même montant peut couvrir une automatisation d'une tâche ou d'un service entier. Un devis sérieux se lit à trois choses, pas au prix affiché : le nombre d'heures estimées, la tâche exactement nommée, et le temps mesuré qu'elle coûte aujourd'hui. Sans ces trois éléments, le prix est une supposition, qu'il soit bas ou élevé.",
  keyword: "Budget",
  blocks: [
    {
      kind: "p",
      text: "C'est la première question posée, et c'est normal : personne ne veut engager une dépense sans savoir à quoi s'attendre. Le problème est qu'elle arrive avant la seule question qui permet d'y répondre, qui est « automatiser quoi, exactement ».",
    },
    { kind: "h2", text: "Ce que le marché affiche aujourd'hui" },
    {
      kind: "p",
      text: "En septembre 2026, les prestataires romands qui publient leurs prix annoncent une mise en place entre 2'000 et 10'000 CHF selon le nombre de processus touchés, parfois à partir de 1'900 CHF, avec un abonnement de suivi facultatif. Plusieurs proposent un premier échange gratuit de trente minutes.",
    },
    {
      kind: "p",
      text: "Ces fourchettes sont exactes et à peu près inutiles. Elles décrivent ce que les prestataires facturent, pas ce que votre problème coûte. Deux projets à 6'000 CHF peuvent livrer l'un une automatisation qui économise huit heures par semaine, l'autre un outil que personne n'ouvre.",
    },
    { kind: "h2", text: "Ce qui fait vraiment varier le montant" },
    {
      kind: "list",
      items: [
        "Le nombre de systèmes à connecter. Une tâche qui vit dans un seul logiciel coûte une fraction d'une tâche qui traverse la messagerie, le logiciel comptable et un fichier partagé.",
        "L'état de la donnée d'entrée. Des documents standardisés se traitent vite. Des documents envoyés dans dix formats différents par trente fournisseurs demandent un travail de tolérance aux cas particuliers, qui est l'essentiel du budget.",
        "Le niveau de contrôle humain exigé. Un système qui propose et attend validation coûte moins cher qu'un système autorisé à agir seul, parce que le second doit gérer ses propres erreurs.",
        "L'hébergement. Un montage qui doit rester dans vos locaux implique du matériel et une installation sur place.",
      ],
    },
    { kind: "h2", text: "Comment un prix devrait se construire" },
    {
      kind: "p",
      text: "Un devis se calcule, il ne s'affiche pas. L'ordre est simple : on mesure d'abord ce que la tâche coûte aujourd'hui, on estime ensuite les heures de construction, on applique un taux, on ajoute la marge. Le prix sort de là. Publier un tarif avant d'avoir vu le travail revient à parier sur la moyenne, et la moyenne se trompe dans les deux sens.",
    },
    {
      kind: "example",
      title: "Les trois lignes à chercher dans un devis",
      lines: [
        "1. La tâche nommée précisément, pas « automatisation de la facturation »",
        "2. Le nombre d'heures estimées, et ce qui se passe si elles sont dépassées",
        "3. Le coût mensuel actuel de cette tâche, mesuré, pas estimé de mémoire",
      ],
    },
    {
      kind: "p",
      text: "Si la troisième ligne manque, personne ne pourra dire dans six mois si le projet a servi. C'est la ligne qui manque le plus souvent.",
    },
    { kind: "h2", text: "Le calcul qui compte plus que le prix" },
    {
      kind: "p",
      text: "Le bon chiffre n'est pas le montant du devis, c'est le nombre de mois avant que l'économie dépasse la dépense. Une tâche qui coûte 3'000 CHF par mois en temps de travail et qu'une automatisation de 9'000 CHF ramène à 500 CHF se rembourse en un peu plus de trois mois. La même automatisation sur une tâche à 400 CHF par mois ne se rembourse jamais.",
    },
    {
      kind: "quote",
      text: "Un devis trop bas sur une tâche qui ne coûte rien reste une mauvaise affaire. Un devis élevé sur une tâche qui saigne est la meilleure dépense de l'année.",
    },
    { kind: "h2", text: "Et l'audit, faut-il le payer ?" },
    {
      kind: "p",
      text: "Beaucoup de prestataires offrent l'audit. C'est commercialement habile et cela crée un biais : un diagnostic gratuit est financé par le projet qui suit, donc il a intérêt à conclure qu'un projet est nécessaire.",
    },
    {
      kind: "p",
      text: "Un audit payé se permet de dire non. Chez moi, la demi-journée de mesure est facturée, et si le rapport entre le coût de la tâche et celui de l'automatisation ne tient pas, on s'arrête là : vous aurez payé la mesure, et vous aurez évité un projet. C'est le résultat le moins spectaculaire et souvent le plus rentable.",
    },
  ],
  sources: [],
};
