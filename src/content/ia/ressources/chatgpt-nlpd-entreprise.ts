import { card, type Resource } from "../ressources.ts";

export const ARTICLE: Resource = {
  ...card("chatgpt-nlpd-entreprise"),
  question: "Que risque une entreprise suisse qui met des données personnelles dans ChatGPT ?",
  answer:
    "Au sens de la nLPD, l'entreprise qui met des données personnelles dans ChatGPT reste responsable de ce traitement, y compris de la communication de ces données à l'étranger. Le risque dépend de ce qui est envoyé : un texte anonyme ne pose pas de problème, un dossier client avec des noms en pose un.",
  keyword: "ChatGPT nLPD entreprise",
  blocks: [
    {
      kind: "p",
      text: "Cet article n'est pas un avis juridique. Il résume ce que dit la loi, à partir de ses articles et des publications du Préposé fédéral, et il décrit ce que j'observe dans les entreprises romandes. Les points marqués à vérifier doivent l'être avec votre conseil.",
    },
    {
      kind: "resume",
      items: [
        "La nLPD s'applique à toute entreprise suisse qui traite des données personnelles, quelle que soit sa taille.",
        "Mettre un document avec des données personnelles dans un outil cloud est un traitement et, selon l'éditeur, une communication à l'étranger.",
        "Le risque réel se joue sur trois points : la base du traitement, l'information des personnes, et la sécurité des données.",
        "La solution simple est de ne pas envoyer : anonymiser avant, ou traiter sur place.",
      ],
    },
    { kind: "h2", text: "Ce que la nLPD demande, en quatre points" },
    {
      kind: "p",
      text: "La loi fédérale sur la protection des données révisée est entrée en vigueur le 1er septembre 2023. Elle s'applique aux traitements de données personnelles, c'est-à-dire à toute information qui se rapporte à une personne identifiée ou identifiable : un nom, un e-mail, un numéro de téléphone, mais aussi une facture nominative ou un rapport qui cite quelqu'un (art. 5 LPD).",
    },
    {
      kind: "list",
      items: [
        "Les principes : licéité, bonne foi, proportionnalité, finalité. Vous ne traitez que ce qui est nécessaire, pour un but reconnaissable (art. 6 LPD).",
        "L'information : la personne doit savoir que ses données sont collectées et, le cas échéant, communiquées à l'étranger, avec le nom du pays destinataire (art. 19 LPD).",
        "La sécurité : des mesures techniques et organisationnelles adaptées au risque (art. 8 LPD).",
        "La communication à l'étranger : possible si le pays offre une protection adéquate ou si des garanties existent, sinon soumise aux exceptions prévues, comme le consentement exprès (art. 16 et 17 LPD).",
      ],
    },
    { kind: "h2", text: "Pourquoi ChatGPT est concerné" },
    {
      kind: "p",
      text: "Quand un collaborateur colle un mail de client dans ChatGPT pour en tirer une réponse, trois choses se passent : des données personnelles sont traitées, elles sont communiquées à un tiers, et ce tiers est établi hors de Suisse. Chacune de ces trois choses tombe sous la loi.",
    },
    {
      kind: "p",
      text: "Les versions payantes et les offres pour entreprises apportent des engagements contractuels qui changent l'analyse sur la sécurité et l'usage des données pour l'entraînement. Elles ne changent pas le fait que le document a quitté votre entreprise. Les conditions exactes sont celles publiées par chaque éditeur au moment où vous signez.",
    },
    { kind: "h2", text: "Ce qui est risqué, et ce qui ne l'est pas" },
    { kind: "h3", text: "Pas de données personnelles, pas de problème" },
    {
      kind: "p",
      text: "Demander à ChatGPT de reformuler une politique interne, de résumer un article public ou d'écrire un modèle de mail sans nom ni référence ne traite aucune donnée personnelle. C'est l'usage le plus courant, et il est sans risque de ce point de vue.",
    },
    {
      kind: "h3",
      text: "Des données personnelles ordinaires : une question de base et d'information",
    },
    {
      kind: "p",
      text: "Un mail de client avec son nom et sa demande, une liste de contacts, un contrat nominatif : ce sont des données personnelles ordinaires. Les envoyer suppose que ce traitement soit proportionné, que les personnes en soient informées, et que la communication à l'étranger soit couverte. En pratique, peu d'entreprises ont fait ce travail.",
    },
    { kind: "h3", text: "Des données sensibles : la zone rouge" },
    {
      kind: "p",
      text: "La loi protège davantage certaines données : santé et sphère intime, opinions religieuses, philosophiques, politiques ou syndicales, origine raciale ou ethnique, poursuites et sanctions pénales ou administratives, mesures d'aide sociale, données génétiques et biométriques (art. 5 LPD). Un dossier médical, un dossier de police, une situation de poursuite ne devraient pas passer par un outil cloud grand public. Les avocats et les professions de la santé y ajoutent le secret professionnel, les administrations le secret de fonction.",
    },
    { kind: "h2", text: "Ce que l'entreprise risque concrètement" },
    {
      kind: "p",
      text: "La nLPD prévoit des amendes pénales qui visent les personnes physiques responsables, jusqu'à 250 000 francs dans les cas prévus par la loi, notamment pour violation intentionnelle des obligations d'information (art. 60 LPD) ou pour communication de données à l'étranger sans garanties ni exception (art. 61 LPD). Le Préposé fédéral peut aussi ouvrir une enquête et ordonner des mesures.",
    },
    {
      kind: "p",
      text: "Le risque le plus fréquent n'est pourtant pas l'amende. C'est la question d'un client, d'un donneur d'ordre ou d'un auditeur : « Où sont passées nos données ? » Une réponse floue coûte plus cher qu'une procédure.",
    },
    { kind: "h2", text: "Et le Cloud Act ?" },
    {
      kind: "p",
      text: "Le Cloud Act, loi américaine en vigueur depuis 2018, permet aux autorités des États-Unis d'exiger d'un fournisseur soumis à leur droit les données qu'il contrôle, où qu'elles soient stockées. Un hébergement « en Europe » chez un éditeur américain ne règle donc pas la question de la communication à l'étranger. La seule façon de ne pas avoir à y répondre est que le document ne soit jamais sous le contrôle d'un tel fournisseur : traité sur place, il reste sous le vôtre.",
    },
    { kind: "h2", text: "Comment utiliser l'IA sans s'exposer" },
    {
      kind: "list",
      items: [
        "Écrire une règle simple pour les équipes : aucune donnée personnelle dans un outil cloud sans validation, et jamais de données sensibles.",
        "Anonymiser avant d'envoyer, quand c'est possible : retirer noms, adresses, numéros, références.",
        "Traiter sur place ce qui ne peut pas sortir : une IA locale installée dans l'entreprise lit les documents sans les communiquer à qui que ce soit.",
        "Tenir un registre des traitements et documenter le choix fait pour chaque usage, pour pouvoir répondre le jour où on vous le demande.",
      ],
    },
    {
      kind: "quote",
      text: "Le plus simple pour respecter la loi sur la communication de données à l'étranger, c'est de ne rien communiquer.",
    },
    {
      kind: "p",
      text: "C'est le principe de ce que j'installe chez mes clients : une tâche précise, traitée sur une machine chez eux, sans qu'un document ne sorte. La page sécurité décrit les mesures en détail, et un diagnostic gratuit de 30 minutes est le bon point de départ si vous avez un usage en tête.",
    },
  ],
  sources: [
    {
      label:
        "Loi fédérale sur la protection des données (LPD), articles 5, 6, 8, 16, 17, 19 et 60, fedlex.admin.ch",
      url: "https://www.fedlex.admin.ch/eli/cc/2022/491/fr",
    },
    {
      label:
        "Préposé fédéral à la protection des données et à la transparence (PFPDT), nouvelle loi sur la protection des données",
      url: "https://www.edoeb.admin.ch/",
    },
    {
      label:
        "Clarifying Lawful Overseas Use of Data Act (CLOUD Act), H.R. 4943, 115e Congrès des États-Unis, congress.gov",
      url: "https://www.congress.gov/bill/115th-congress/house-bill/4943",
    },
  ],
};
