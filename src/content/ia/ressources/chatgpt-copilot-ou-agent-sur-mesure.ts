import { card, type Resource } from "../ressources.ts";

export const ARTICLE: Resource = {
  ...card("chatgpt-copilot-ou-agent-sur-mesure"),
  question:
    "Faut-il un abonnement ChatGPT, Microsoft Copilot ou un agent IA sur mesure pour une PME ?",
  answer:
    "Les trois répondent à des besoins différents et ne se remplacent pas. Un abonnement grand public (de l'ordre de 20 à 30 CHF par personne et par mois) sert à un individu qui rédige, résume ou réfléchit : il change le travail personnel et ne change aucun processus. Copilot a du sens dans une entreprise déjà entièrement sur Microsoft 365, parce qu'il lit les documents et les courriels en place. Un agent sur mesure ne se justifie que pour une tâche répétitive identifiée, dont le coût mensuel mesuré dépasse celui de la construction. L'ordre correct est : abonnements d'abord, mesure ensuite, développement en dernier.",
  keyword: "Outils",
  blocks: [
    {
      kind: "p",
      text: "La question arrive presque toujours à l'envers : on demande quel outil prendre avant de savoir quel travail est en cause. Or les trois options ne se comparent pas, elles s'empilent, et la plupart des entreprises devraient commencer par la moins chère.",
    },
    { kind: "h2", text: "L'abonnement grand public" },
    {
      kind: "p",
      text: "Une vingtaine de francs par personne et par mois, actif en cinq minutes. Cela transforme la façon dont une personne rédige, trie ses idées, prépare un document ou comprend un texte technique. C'est le meilleur rapport entre la dépense et l'effet, et c'est aussi la limite : cela améliore des gestes individuels et ne touche à aucun processus.",
    },
    {
      kind: "p",
      text: "Le seul travail à faire avant de déployer, c'est une règle écrite sur ce qui peut y être collé et ce qui ne peut pas. Cinq lignes suffisent, et elles évitent le problème le plus fréquent : personne ne sait ce qu'il a le droit d'envoyer, donc chacun décide seul.",
    },
    { kind: "h2", text: "Copilot, ou l'intégration comme argument" },
    {
      kind: "p",
      text: "L'intérêt de Copilot n'est pas la qualité du modèle, c'est qu'il voit déjà vos courriels, vos fichiers et vos réunions sans qu'on ait rien à brancher. Si l'entreprise vit entièrement dans Microsoft 365, cette intégration vaut plus qu'un modèle légèrement meilleur ailleurs.",
    },
    {
      kind: "p",
      text: "Si la moitié de l'activité se passe hors de cet écosystème, l'argument tombe, et on paie une intégration qu'on n'utilise qu'à moitié.",
    },
    { kind: "h2", text: "L'agent sur mesure" },
    {
      kind: "p",
      text: "Un agent sur mesure fait une chose précise, tout le temps, sans qu'on le lui demande : il récupère les pièces qui arrivent, les extrait, les classe, les renomme, relance ce qui manque. Ce n'est pas un assistant à qui on parle, c'est une machine qui tourne.",
    },
    {
      kind: "p",
      text: "Il ne se justifie qu'à une condition : que la tâche visée soit répétitive, identifiée, et qu'on connaisse son coût mensuel réel. Sans ce chiffre, la décision est une intuition, et une intuition ne rembourse pas un développement.",
    },
    {
      kind: "example",
      title: "La règle de décision",
      lines: [
        "Le travail est individuel et varié : abonnement, rien d'autre",
        "Le travail est dans Microsoft 365 et surtout documentaire : Copilot",
        "La même tâche revient chaque semaine, à l'identique, et coûte cher : agent sur mesure",
        "Vous ne savez pas laquelle de ces trois lignes vous décrit : mesurez avant d'acheter",
      ],
    },
    { kind: "h2", text: "L'erreur la plus coûteuse" },
    {
      kind: "quote",
      text: "Faire développer un agent avant d'avoir donné un abonnement à son équipe, c'est construire une usine avant de savoir si le produit se vend.",
    },
    {
      kind: "p",
      text: "Les abonnements révèlent où l'IA aide réellement dans votre métier, pour quelques centaines de francs et sans engagement. Trois mois d'usage produisent une liste de tâches candidates bien plus juste que n'importe quel atelier. C'est cette liste qui mérite ensuite d'être mesurée, et une ou deux lignes seulement mériteront d'être construites.",
    },
  ],
  sources: [],
};
