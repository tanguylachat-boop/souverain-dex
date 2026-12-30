import { card, type Resource } from "../ressources.ts";

export const ARTICLE: Resource = {
  ...card("ou-vivent-vos-donnees-quand-vous-utilisez-lia"),
  seoTitle: "Où sont stockées vos données quand vous utilisez l'IA ?",
  seoDescription:
    "Sur votre matériel, chez un hébergeur documenté ou dans un service grand public : les trois options réelles pour vos données, et laquelle choisir.",
  question: "Mes données partent-elles à l'étranger si j'utilise l'IA dans mon entreprise ?",
  answer:
    "Cela dépend entièrement du montage choisi, et c'est une décision, pas une fatalité. Trois options existent : un modèle exécuté sur du matériel installé dans vos locaux, où rien ne sort du réseau local ; un hébergement en Suisse ou dans l'Union européenne avec un contrat de sous-traitance ; ou l'usage direct d'un service grand public, où le contrôle est le plus faible. Le choix se fait au début du projet, parce qu'en changer après coup revient presque toujours à tout reconstruire.",
  keyword: "Souveraineté",
  blocks: [
    {
      kind: "p",
      text: "C'est la question qui arrête le plus de projets d'IA en entreprise, et elle arrive presque toujours au mauvais moment : une fois que le système fonctionne, quand quelqu'un demande où passent les dossiers. À ce stade, la réponse est souvent « je vais me renseigner », et le projet s'arrête là.",
    },
    {
      kind: "p",
      text: "Elle se tranche au départ, en même temps que le périmètre. Il n'y a que trois options réelles.",
    },
    { kind: "h2", text: "Option 1 : sur votre matériel" },
    {
      kind: "p",
      text: "Une machine est installée dans vos locaux et fait tourner le modèle localement. Aucune donnée ne quitte votre réseau, et c'est vérifiable : un prestataire informatique peut observer le trafic sortant et constater qu'il n'y en a pas.",
    },
    {
      kind: "list",
      items: [
        "Pour qui : les métiers sous secret professionnel, fiduciaires, avocats, médecins, et toute structure dont les clients l'exigent contractuellement.",
        "Ce que ça coûte : du matériel à l'achat, et des modèles plus petits que ceux des services en ligne.",
        "La limite : un modèle local reste moins performant sur les tâches de rédaction libre. Sur l'extraction et le classement de documents, l'écart est faible.",
      ],
    },
    { kind: "h2", text: "Option 2 : hébergé, et documenté" },
    {
      kind: "p",
      text: "Le système tourne sur une infrastructure en Suisse ou dans l'Union européenne, avec un contrat de sous-traitance qui nomme les serveurs, les modèles et la durée de conservation. Les données sortent de chez vous, mais vers un endroit identifié, sous un contrat que vous pouvez produire si on vous le demande.",
    },
    {
      kind: "p",
      text: "C'est le cas courant, et il convient à la grande majorité des entreprises. Le point qui compte n'est pas que les données sortent, c'est que vous puissiez dire précisément où elles vont, à qui, et pour combien de temps.",
    },
    { kind: "h2", text: "Option 3 : le service grand public" },
    {
      kind: "p",
      text: "Coller un document dans une interface publique est la solution la plus rapide et la moins maîtrisée. Selon l'offre souscrite, les contenus peuvent servir à entraîner des modèles, et l'entreprise n'a en général aucune trace de ce qui a été envoyé ni par qui.",
    },
    {
      kind: "quote",
      text: "Le risque, dans presque tous les cas, n'est pas le fournisseur. C'est qu'aucun collaborateur ne sache ce qu'il a le droit d'y coller, parce que personne ne le lui a écrit.",
    },
    {
      kind: "p",
      text: "Si cette option est retenue, elle doit l'être explicitement, avec une règle écrite sur ce qui peut y passer et ce qui ne peut pas. Une règle qui tient en cinq lignes vaut mieux qu'une politique de dix pages que personne ne lit.",
    },
    { kind: "h2", text: "Ce que dit la loi suisse" },
    {
      kind: "p",
      text: "La nouvelle loi sur la protection des données n'interdit pas d'envoyer des données à l'étranger. Elle impose de savoir où elles vont, de garantir un niveau de protection adéquat, et de pouvoir le démontrer. Le secret professionnel, lui, est une obligation distincte et plus stricte, propre à certaines professions, et c'est lui qui conduit le plus souvent à l'option 1.",
    },
    {
      kind: "p",
      text: "Cet article décrit une pratique d'ingénierie et ne remplace pas un avis juridique. Pour un cas soumis au secret professionnel, faites valider le montage par votre conseil avant de signer quoi que ce soit.",
    },
  ],
  sources: [],
};
