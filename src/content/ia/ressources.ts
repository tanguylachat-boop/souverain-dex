/**
 * La liste des articles : ce que les listes en montrent (titre, résumé, dates,
 * thème). Le texte de chacun est dans son propre fichier, `ressources/<slug>.ts`,
 * que seule sa page télécharge. Ajouter un article : une fiche ici, son texte
 * là-bas, sa route dans `routes/` (docs/i18n.md).
 *
 * Chaque article ouvre par une réponse directe dans les deux premières
 * phrases : un assistant qui cherche quoi citer prend le premier passage qui se
 * suffit à lui-même. Les passages juridiques citent leur source (textes vérifiés
 * sur fedlex le 26.10.2026, voir docs/a-completer.md D). Aucun chiffre inventé,
 * aucun client nommé.
 */

export type ResourceBlock =
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "list"; items: readonly string[] }
  | { kind: "quote"; text: string }
  | { kind: "resume"; items: readonly string[] }
  /** Un exemple chiffré, affiché avec une étiquette qui le dit. */
  | { kind: "example"; title: string; lines: readonly string[] };

/** Ce que les listes montrent d'un article. */
export type ResourceCard = {
  slug: string;
  title: string;
  summary: string;
  published: string;
  /** Date de la dernière modification de fond (sitemap, dateModified). */
  updated?: string;
  readingMinutes: number;
  tag: string;
  author: string;
};

/** Un article entier : sa fiche et son texte. */
export type Resource = ResourceCard & {
  question: string;
  answer: string;
  keyword: string;
  /**
   * Titre et description pour Google, quand ils diffèrent du titre (H1) et du
   * résumé de l'article : calés sur les recherches réelles de la Search
   * Console (08.12.2026).
   */
  seoTitle?: string;
  seoDescription?: string;
  blocks: readonly ResourceBlock[];
  sources: ReadonlyArray<{ label: string; url: string }>;
};

/** Une fiche telle qu'elle s'écrit : le slug est sa clé, l'auteur est commun à toutes. */
export type CardText = Omit<ResourceCard, "slug" | "author">;

const AUTHOR = "Tanguy Lachat";

const CARDS = {
  "ia-locale-entreprise-suisse": {
    title: "IA locale en entreprise : utiliser l'IA sans que vos données quittent la Suisse",
    summary:
      "Ce qu'est une IA locale, dite aussi souveraine ou on-premise, ce qu'elle change pour une entreprise suisse, quel matériel il faut et comment démarrer.",
    published: "2026-10-24",
    updated: "2026-11-05",
    readingMinutes: 7,
    tag: "IA locale",
  },
  "chatgpt-nlpd-entreprise": {
    title: "ChatGPT et la nLPD : ce que votre entreprise risque vraiment",
    summary:
      "Mettre des données de clients dans ChatGPT engage l'entreprise au sens de la nLPD. Ce que dit la loi, ce qui est risqué, le Cloud Act, comment s'en protéger.",
    published: "2026-10-24",
    updated: "2026-11-05",
    readingMinutes: 8,
    tag: "nLPD",
  },
  "secret-professionnel-ia": {
    title:
      "Secret professionnel et IA : ce que les fiduciaires, avocats et médecins doivent savoir",
    summary:
      "Un dossier mis dans un outil d'IA en ligne est révélé à un tiers. Ce que dit l'art. 321 CP, ce qui reste possible, comment utiliser l'IA sans rompre le secret.",
    published: "2026-10-24",
    updated: "2026-11-05",
    readingMinutes: 7,
    tag: "Secret professionnel",
  },
  "fiduciaire-automatiser-saisie-pieces-ia": {
    title: "Fiduciaire : automatiser la saisie des pièces avec une IA installée au cabinet",
    summary:
      "Comment une IA installée au cabinet lit les pièces, les classe et propose les écritures dans Bexio sans qu'un dossier ne sorte, et par où commencer.",
    published: "2026-10-24",
    updated: "2026-11-05",
    readingMinutes: 8,
    tag: "Fiduciaires",
  },
  "mesurer-le-temps-qu-une-tache-coute-vraiment": {
    title: "Mesurer ce qu'une tâche coûte vraiment avant d'automatiser quoi que ce soit",
    summary:
      "La plupart des projets d'automatisation démarrent sur une intuition et finissent sans preuve. La mesure qui la remplace, faite en une demi-journée.",
    published: "2026-09-23",
    readingMinutes: 6,
    tag: "Méthode",
  },
  "ou-vivent-vos-donnees-quand-vous-utilisez-lia": {
    title:
      "Où vivent vos données quand vous utilisez l'IA, et pourquoi la question se tranche au départ",
    summary:
      "L'hébergement arrête la moitié des projets d'IA en entreprise, presque toujours trop tard. Les trois options réelles, et laquelle convient à quelle situation.",
    published: "2026-09-23",
    readingMinutes: 7,
    tag: "Souveraineté",
  },
  "combien-coute-une-automatisation-ia-pme-suisse": {
    title: "Combien coûte une automatisation IA pour une PME suisse ?",
    summary:
      "Le marché romand affiche entre 2'000 et 10'000 CHF par projet. Ce que ces fourchettes recouvrent, et comment vérifier qu'un devis tient avant de le signer.",
    published: "2026-09-23",
    readingMinutes: 6,
    tag: "Budget",
  },
  "chatgpt-copilot-ou-agent-sur-mesure": {
    title: "ChatGPT, Copilot ou un agent sur mesure : lequel pour votre PME ?",
    summary:
      "Les trois ne répondent pas au même besoin, et l'ordre dans lequel on les adopte compte davantage que le choix lui-même. Ce qui se décide en dix minutes.",
    published: "2026-09-23",
    readingMinutes: 5,
    tag: "Outils",
  },
  "plateforme-automatisation-ou-code": {
    title: "Zapier, Make, n8n ou du code : sur quoi construire une automatisation qui dure ?",
    summary:
      "Les plateformes sont imbattables pour tester une idée en une après-midi, et fragiles comme fondation. Où passe la frontière, et quand changer de terrain.",
    published: "2026-09-23",
    readingMinutes: 6,
    tag: "Ingénierie",
  },
} satisfies Record<string, CardText>;

/** La fiche d'un article, que son fichier reprend : titre et dates ne s'écrivent qu'une fois. */
export function card(slug: keyof typeof CARDS): ResourceCard {
  return { slug, author: AUTHOR, ...CARDS[slug] };
}

/** Toutes les fiches, les plus récentes d'abord. */
export const ALL_RESOURCES: ReadonlyArray<ResourceCard> = Object.entries(CARDS)
  .map(([slug, text]) => ({ slug, author: AUTHOR, ...text }))
  .sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : 0));

export function resourceBySlug(slug: string): ResourceCard | undefined {
  return ALL_RESOURCES.find((r) => r.slug === slug);
}
