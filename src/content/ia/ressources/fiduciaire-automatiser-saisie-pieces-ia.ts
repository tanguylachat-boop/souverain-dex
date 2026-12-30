import { card, type Resource } from "../ressources.ts";

export const ARTICLE: Resource = {
  ...card("fiduciaire-automatiser-saisie-pieces-ia"),
  seoTitle: "Automatisation fiduciaire : saisir les pièces avec l'IA",
  seoDescription:
    "Une IA installée au cabinet lit les pièces, les classe et propose les écritures dans Bexio, sans qu'un dossier sorte. Ce qu'elle fait, par où commencer.",
  question:
    "Comment une fiduciaire peut-elle automatiser la saisie des pièces sans sortir les dossiers du cabinet ?",
  answer:
    "En installant une IA sur une machine dans le cabinet, branchée sur le logiciel comptable. Elle lit chaque pièce, extrait les montants, dates et TVA, propose l'écriture, et le collaborateur valide. Les dossiers ne quittent pas le cabinet, et les heures de saisie sont mesurées avant et après.",
  keyword: "IA fiduciaire",
  blocks: [
    {
      kind: "p",
      text: "Cet article décrit comment cela fonctionne concrètement, ce que le système fait bien, ce qui demande encore une validation humaine, et par où commencer. Il s'appuie sur ce que j'installe chez mes clients et sur le pilote en cours dans un cabinet romand.",
    },
    {
      kind: "resume",
      items: [
        "La saisie des pièces est la tâche la plus répétitive du cabinet et celle qui se prête le mieux à l'automatisation.",
        "Le système lit les pièces sur une machine au cabinet, les classe par mandat et propose les écritures dans Bexio.",
        "Le collaborateur valide ou corrige ; le système apprend des corrections.",
        "On mesure les heures de saisie avant l'installation, puis chaque mois après.",
      ],
    },
    { kind: "h2", text: "Pourquoi commencer par la saisie" },
    {
      kind: "p",
      text: "Dans un cabinet, la saisie des pièces a trois caractéristiques qui en font le point de départ idéal : elle se répète chaque semaine, elle suit des règles stables, et elle porte sur des documents qui ne peuvent pas sortir. C'est aussi la tâche que les collaborateurs ont le moins de regret à voir partir.",
    },
    {
      kind: "p",
      text: "Les outils de reconnaissance de documents existent depuis longtemps. Ce qui change avec les modèles récents, c'est leur capacité à comprendre une pièce inhabituelle, à lire une facture manuscrite ou mal cadrée, et à proposer un compte plutôt que seulement des chiffres.",
    },
    { kind: "h2", text: "Comment le système fonctionne, étape par étape" },
    { kind: "h3", text: "1. Les pièces arrivent" },
    {
      kind: "p",
      text: "Par scan, par e-mail, par dépôt dans un dossier partagé ou par photo depuis un téléphone : les pièces sont déposées là où le cabinet les reçoit déjà. Le système surveille ces points d'entrée sur le réseau du cabinet.",
    },
    { kind: "h3", text: "2. La lecture" },
    {
      kind: "p",
      text: "Chaque pièce est lue sur la machine du cabinet. Le système identifie le type de document, le fournisseur ou le client, la date, les montants hors taxe et TTC, le taux de TVA, la référence. Pour les factures QR suisses, il lit directement le code QR, ce qui élimine les erreurs de saisie sur les montants et les références de paiement. Les pièces arrivent en PDF ou en image (scan, photo).",
    },
    { kind: "h3", text: "3. Le classement" },
    {
      kind: "p",
      text: "La pièce est rangée dans le dossier du bon mandat, renommée selon la convention du cabinet, et prête pour l'archivage. Une pièce que le système ne sait pas attribuer est mise de côté avec la raison, pour un traitement manuel.",
    },
    { kind: "h3", text: "4. L'écriture proposée" },
    {
      kind: "p",
      text: "L'écriture est préparée dans Bexio, avec le compte et le code TVA proposés à partir du plan comptable du mandat et des écritures passées. Le collaborateur la voit dans une interface accessible depuis le réseau du cabinet, la valide en un clic ou la corrige. Pour Abacus, Crésus ou WinBIZ, l'état du connecteur est précisé lors du diagnostic.",
    },
    { kind: "h3", text: "5. L'apprentissage" },
    {
      kind: "p",
      text: "Chaque correction est mémorisée pour le mandat concerné. Un fournisseur imputé une fois sur un compte y sera proposé la fois suivante. Le taux de corrections baisse avec les semaines, et il est suivi dans le rapport mensuel.",
    },
    { kind: "h2", text: "Ce qui reste à la main du collaborateur" },
    {
      kind: "list",
      items: [
        "La validation finale de chaque écriture : rien n'est comptabilisé sans un clic.",
        "Les pièces mises de côté : lisibilité insuffisante, mandat inconnu, montant douteux.",
        "Les cas de jugement : une refacturation, un acompte, une pièce qui concerne deux exercices.",
        "Le bouclement, la révision et la relation avec le client, qui ne sont pas de la saisie.",
      ],
    },
    { kind: "h2", text: "Ce qu'il faut mesurer avant d'installer" },
    {
      kind: "p",
      text: "Le seul chiffre qui compte est le temps de saisie par semaine, mesuré sur une semaine réelle, mandat par mandat si possible. C'est ce chiffre qui dit si l'installation vaut la peine, et c'est contre lui que le rapport mensuel compare les heures réellement gagnées après la mise en service.",
    },
    {
      kind: "example",
      title: "Ce que contient la mesure",
      lines: [
        "Nombre de pièces par semaine",
        "Temps moyen par pièce, saisie et classement",
        "Part des factures QR",
        "Part des pièces difficiles (manuscrites, photos)",
        "Heures par semaine, total",
      ],
    },
    { kind: "h2", text: "Le secret professionnel et la nLPD" },
    {
      kind: "p",
      text: "Le système est conçu pour que rien ne sorte du cabinet : la lecture, le classement et la préparation des écritures se font sur la machine installée dans vos locaux, et l'échange avec Bexio se fait depuis votre réseau, avec vos comptes. Les mesures de sécurité, l'accès, la journalisation et ce qui se passe en fin de contrat sont décrits dans le dossier sécurité.",
    },
    { kind: "h2", text: "Par où commencer" },
    {
      kind: "p",
      text: "Par un diagnostic de 30 minutes : on identifie les mandats et les types de pièces qui coûtent le plus d'heures, puis on mesure. La page dédiée aux fiduciaires décrit l'offre, et le diagnostic se réserve au bas de cette page.",
    },
  ],
  sources: [
    {
      label: "Loi fédérale sur la protection des données (LPD), fedlex.admin.ch",
      url: "https://www.fedlex.admin.ch/eli/cc/2022/491/fr",
    },
    {
      label: "Code pénal suisse, article 321, fedlex.admin.ch",
      url: "https://www.fedlex.admin.ch/eli/cc/54/757_781_799/fr#art_321",
    },
    {
      label: "SIX, la facture QR en Suisse",
      url: "https://www.six-group.com/fr/products-services/banking-services/payment-standardization/standards/qr-bill.html",
    },
  ],
};
